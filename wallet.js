// Import TronWeb
const TronWeb = require('tronweb');

// 🔹 Replace with YOUR details
const walletAddress = 'TFLfv6XXyMZFSDZGSQbeFh7K5jsgfT1DRf';   // Your sending wallet
const privateKey   = 'YOUR_PRIVATE_KEY_HERE';                 // Your private key
const targetAddress = 'TU2QnUAenAHrg1kpzEomhhovayp92VeDyA';   // Your TrustWallet address

// USDT TRC-20 Contract
const usdtContract = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';

// TronWeb instance
const tronWeb = new TronWeb({
  fullHost: 'https://api.trongrid.io',
  privateKey: privateKey
});

// ----------- BALANCES -----------

// Fetch TRX balance
async function getTRXBalance(address) {
  const balance = await tronWeb.trx.getBalance(address);
  return balance / 1e6;
}

// Fetch USDT balance
async function getUSDTBalance(contractAddress, address) {
  const contract = await tronWeb.contract().at(contractAddress);
  const balance = await contract.balanceOf(address).call();
  return parseInt(balance.toString()) / 1e6;
}

// ----------- SEND FUNCTIONS -----------

// Send TRX
async function sendTRX(amount) {
  const tx = await tronWeb.trx.sendTransaction(targetAddress, amount * 1e6);
  console.log(`✅ Sent ${amount} TRX, TXID: ${tx.txid}`);
}

// Send USDT
async function sendUSDT(amount) {
  const contract = await tronWeb.contract().at(usdtContract);
  const tx = await contract.transfer(targetAddress, amount * 1e6).send();
  console.log(`✅ Sent ${amount} USDT, TXID: ${tx}`);
}

// ----------- MAIN RUN -----------
(async () => {
  try {
    console.log("📊 Checking balances...");

    const trxBalance = await getTRXBalance(walletAddress);
    const usdtBalance = await getUSDTBalance(usdtContract, walletAddress);

    console.log(`TRX Balance: ${trxBalance}`);
    console.log(`USDT Balance: ${usdtBalance}`);

    // Example: send HALF your TRX and USDT
    if (trxBalance > 0) {
      const trxToSend = trxBalance / 2;
      await sendTRX(trxToSend);
    }

    if (usdtBalance > 0) {
      const usdtToSend = usdtBalance / 2;
      await sendUSDT(usdtToSend);
    }

    console.log("✅ Transfers attempted.");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
})();
