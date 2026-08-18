const validPin = 1234;
// add money system
document.getElementById('add-btn').addEventListener('click', function (e) {
  e.preventDefault();
  const bank = document.getElementById('bank').value;
  const accountNumber = document.getElementById('Bank-Account-Number').value;
  const amountAdd = parseInt(document.getElementById('Amount-to-Add').value);
  const pinNumber = parseInt(document.getElementById('Pin-Number').value);

  const availableAmount = parseInt(document.getElementById('main-amount').innerText);
  if (accountNumber.length < 11) {
    alert("please provide  valid account number");
    return;
  }
  if (pinNumber !== validPin) {
    alert("Please provide valid pin!!!!");
    return;
  }
  const totalNewAvailableAmount = amountAdd + availableAmount;
  document.getElementById('main-amount').innerText = totalNewAvailableAmount;
})
// toggle system
document.getElementById('add-money-btn').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('cash-out-parent').style.display = 'none';
  document.getElementById('add-money-parent').style.display = 'block';
  document.getElementById('transfer-money-parent').style.display = 'none';
  document.getElementById('bonus-money-parent').style.display = 'none';
  document.getElementById('pay-bill-parent').style.display = 'none';
  document.getElementById('transations-parent').style.display = 'none';
  document.getElementById('latest-payment-parent').style.display = 'none';



});
document.getElementById('cashout-btn').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('add-money-parent').style.display = 'none';
  document.getElementById('cash-out-parent').style.display = 'block';
  document.getElementById('transfer-money-parent').style.display = 'none';
  document.getElementById('bonus-money-parent').style.display = 'none';
  document.getElementById('pay-bill-parent').style.display = 'none';
  document.getElementById('transations-parent').style.display = 'none';
  document.getElementById('latest-payment-parent').style.display = 'none';




});
document.getElementById('transfer').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('add-money-parent').style.display = 'none';
  document.getElementById('cash-out-parent').style.display = 'none';
  document.getElementById('transfer-money-parent').style.display = 'block';
  document.getElementById('bonus-money-parent').style.display = 'none';
  document.getElementById('pay-bill-parent').style.display = 'none';
  document.getElementById('transations-parent').style.display = 'none';
  document.getElementById('latest-payment-parent').style.display = 'none';




});
document.getElementById('getbonus-btn').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('add-money-parent').style.display = 'none';
  document.getElementById('cash-out-parent').style.display = 'none';
  document.getElementById('transfer-money-parent').style.display = 'none';
  document.getElementById('bonus-money-parent').style.display = 'block';
  document.getElementById('pay-bill-parent').style.display = 'none';
  document.getElementById('transations-parent').style.display = 'none';
  document.getElementById('latest-payment-parent').style.display = 'none';



});
document.getElementById('pay-bill').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('add-money-parent').style.display = 'none';
  document.getElementById('cash-out-parent').style.display = 'none';
  document.getElementById('transfer-money-parent').style.display = 'none';
  document.getElementById('bonus-money-parent').style.display = 'none';
  document.getElementById('pay-bill-parent').style.display = 'block';
  document.getElementById('transations-parent').style.display = 'none';
  document.getElementById('latest-payment-parent').style.display = 'none';


});
document.getElementById('transation').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('add-money-parent').style.display = 'none';
  document.getElementById('cash-out-parent').style.display = 'none';
  document.getElementById('transfer-money-parent').style.display = 'none';
  document.getElementById('bonus-money-parent').style.display = 'none';
  document.getElementById('pay-bill-parent').style.display = 'none';
  document.getElementById('transations-parent').style.display = 'block';
  document.getElementById('latest-payment-parent').style.display = 'none';

});
// cash out system
document.getElementById('cashout-btn-withdrew').addEventListener('click', function (e) {
  e.preventDefault();
  const accountNumberWithdrew = document.getElementById('Bank-Account-Number-withdrew').value;
  const amountWithdrew = parseInt(document.getElementById('Amount-to-withdrew').value);
  const pinWithdrew = parseInt(document.getElementById('Pin-Number-withdrew').value);
  const availbleAmountMain = parseInt(document.getElementById('main-amount').innerText);
  if (accountNumberWithdrew.length < 11) {
    alert("please provide  valid account number");
    return;
  }
  if (pinWithdrew !== validPin) {
    alert("Please provide valid pin!!!!");
    return;
  }
  const totalWithdrewAmount = availbleAmountMain - amountWithdrew;
  document.getElementById('main-amount').innerText = totalWithdrewAmount;
});
// transfer money
document.getElementById('btn-transfer').addEventListener('click', function (e) {
  e.preventDefault();
  const userAccoutNumber = document.getElementById('user-account-number').value;
  const transferAmount = parseInt(document.getElementById('Amount-to-transfer').value);
  const transferPin = parseInt(document.getElementById('Pin-Number-transfer').value);


  const availableAmountMaintransfer = parseInt(document.getElementById('main-amount').innerText);
  if (userAccoutNumber.length < 11) {
    alert("Please Provide a Valid User Account");
    return;
  }
  if (transferPin !== validPin) {
    alert('Please Provide a Valid Pin!!');
    return;
  }
  const availableTotalTransferMoney = availableAmountMaintransfer - transferAmount;
  document.getElementById('main-amount').innerText = availableTotalTransferMoney;


})
// Pay Bill
document.getElementById('pay-btn').addEventListener('click', function (e) {
  e.preventDefault();
  const bankSelect = document.getElementById('bank-to-pay').value;
  const billAccountNumber = document.getElementById('bill-Account-Number').value;
  const billAmount = parseInt(document.getElementById('Amount-to-bill').value);
  const billPin = parseInt(document.getElementById('Pin-Number-bill').value);


  const availableBillPayment = parseInt(document.getElementById('main-amount').innerText);
  if (billAccountNumber.length > 11) {
    alert("Please Provide Valid Account Number");
    return;
  }
  if (billPin !== validPin) {
    alert('please provide a valid pin');
    return;
  }
  const availableTotalBillPayment = availableBillPayment - billAmount;
  document.getElementById('main-amount').innerText = availableTotalBillPayment;

})
