const themeButtons = document.querySelectorAll('[data-theme-value]');
const validThemes = new Set(['system', 'light', 'dark']);
const storageKey = 'atsiege-mail-theme';
const aiHelpTrigger = document.querySelector('#ai-help-trigger');
const aiHelpDialog = document.querySelector('#ai-help-dialog');
const copyPromptButton = document.querySelector('#copy-prompt');
const promptText = document.querySelector('#ai-prompt-text');
const copyStatus = document.querySelector('#copy-status');

function readSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(storageKey);
    return validThemes.has(savedTheme) ? savedTheme : 'system';
  } catch {
    return 'system';
  }
}

function applyTheme(theme, savePreference = true) {
  const nextTheme = validThemes.has(theme) ? theme : 'system';

  if (nextTheme === 'system') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = nextTheme;
  }

  for (const button of themeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.themeValue === nextTheme));
  }

  if (!savePreference) return;

  try {
    if (nextTheme === 'system') {
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, nextTheme);
    }
  } catch {
    // The page remains fully usable when browser storage is unavailable.
  }
}

for (const button of themeButtons) {
  button.addEventListener('click', () => applyTheme(button.dataset.themeValue));
}

applyTheme(readSavedTheme(), false);

if (aiHelpTrigger && aiHelpDialog) {
  aiHelpTrigger.addEventListener('click', () => {
    aiHelpDialog.showModal();
    document.body.classList.add('dialog-open');
  });

  aiHelpDialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    aiHelpTrigger.focus();
  });

  aiHelpDialog.addEventListener('click', (event) => {
    if (event.target === aiHelpDialog) aiHelpDialog.close();
  });
}

function copyWithFallback(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', '');
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.append(textArea);
  textArea.select();
  const copied = document.execCommand('copy');
  textArea.remove();
  return copied;
}

if (copyPromptButton && promptText && copyStatus) {
  copyPromptButton.addEventListener('click', async () => {
    const text = promptText.innerText.trim();
    let copied = false;

    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = copyWithFallback(text);
    }

    const label = copyPromptButton.querySelector('.copy-label');
    copyPromptButton.classList.toggle('is-copied', copied);
    label.textContent = copied ? '已复制' : '复制失败';
    copyStatus.textContent = copied ? '现在可以粘贴给 AI 助手' : '请手动选择上方文字复制';

    window.setTimeout(() => {
      copyPromptButton.classList.remove('is-copied');
      label.textContent = '复制提示词';
      copyStatus.textContent = '';
    }, 2600);
  });
}
