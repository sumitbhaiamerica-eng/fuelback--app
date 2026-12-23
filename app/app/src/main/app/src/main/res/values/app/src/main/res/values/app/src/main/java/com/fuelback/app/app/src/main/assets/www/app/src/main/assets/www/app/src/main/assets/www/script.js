let selectedDenom = 1000;
let selectedCashback = 45;

function selectDenom(denom, cashback, btnEl) {
  selectedDenom = denom;
  selectedCashback = cashback;

  // Update active button
  document.querySelectorAll('.denom-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');

  // Update prices
  const formatted = denom.toLocaleString('en-IN');
  const oldPriceVal = Math.round(denom * 1.05).toLocaleString('en-IN');

  document.getElementById('mainPrice').textContent = `Rs. ${formatted}`;
  document.getElementById('oldPrice').textContent = `Rs. ${oldPriceVal}`;
  document.getElementById('cashbackText').textContent = `+ Rs. ${cashback} cashback`;
  document.getElementById('visualCardAmount').textContent = `Rs. ${formatted}`;

  // Update modal texts
  document.getElementById('modalDenomText').textContent = `Denomination Rs. ${formatted}`;
  document.getElementById('modalCashback').textContent = `+Rs. ${cashback}`;
}

function openModal() {
  document.getElementById('rebateModal').classList.add('open');
}

function closeModal() {
  document.getElementById('rebateModal').classList.remove('open');
}

function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById('fullName').value;
  const address = document.getElementById('address').value;
  const email = document.getElementById('email').value;

  // Save locally (Future Admin Panel API can be connected here)
  const applicationData = {
    name,
    address,
    email,
    denomination: selectedDenom,
    cashback: selectedCashback,
    date: new Date().toISOString()
  };
  localStorage.setItem('fuelback_last_application', JSON.stringify(applicationData));

  alert(`Application Submitted Successfully!\n\nName: ${name}\nCard: Shell Fuel Gift Card (Rs. ${selectedDenom})\nCashback: +Rs. ${selectedCashback}\n\nAapki Rebate Card 24-48 hours me verify hogi.`);
  closeModal();
  document.getElementById('claimForm').reset();
}

function setLang(lang) {
  document.querySelectorAll('.lang').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
}
