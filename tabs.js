
function changeTab(tabId) {
  const tabs = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.tab-btn');

  tabs.forEach(tab => {
    tab.classList.add('hidden');
  });

  buttons.forEach(button => {
    button.classList.remove('active');
  });

  document.getElementById(tabId)?.classList.remove('hidden');
}
