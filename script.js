// 클린리드 초기 홈페이지: 현재는 데모 모드입니다.
// 실제 고객 접수를 시작하기 전, 운영자의 Google Form 또는 안전한 백엔드와 연결하고
// 개인정보 처리방침 및 제3자 제공 동의 항목을 실제 제휴업체 기준으로 완성하세요.
const form = document.querySelector('#leadForm');
const message = document.querySelector('#formMessage');
const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
dateInput.min = localToday;

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.querySelector(`input[name="service"][value="${link.dataset.service}"]`);
    if (target) target.checked = true;
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const phone = form.elements.phone.value.replace(/[\s-]/g, '');
  if (!/^01[016789]\d{7,8}$/.test(phone)) {
    message.textContent = '휴대전화 번호를 확인해 주세요. 예: 01012345678';
    form.elements.phone.focus();
    return;
  }
  if (!form.elements.privacy.checked) {
    message.textContent = '개인정보 안내 확인 항목을 체크해 주세요.';
    return;
  }
  message.textContent = '시연 입력이 확인되었습니다. 현재 데모 버전은 정보를 저장하거나 전송하지 않습니다. 실제 접수 기능은 Google Form 또는 백엔드 연결 후 사용할 수 있습니다.';
  message.scrollIntoView({behavior:'smooth', block:'nearest'});
});
