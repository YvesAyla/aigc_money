// 获取页面元素
const inputEl = document.getElementById('input');
const outputEl = document.getElementById('output');
const runBtn = document.querySelector('.btn-polish');
const wordCountEl = document.getElementById('word-count');
const statusEl = document.getElementById('status');

// 实时字数统计
inputEl.addEventListener('input', function () {
  const text = inputEl.value.trim();
  wordCountEl.textContent = text.length;
});

// 点击润色按钮
runBtn.addEventListener('click', function () {
  const text = inputEl.value.trim();

  // 空内容判断
  if (!text) {
    statusEl.textContent = '请输入需要润色的内容';
    statusEl.className = 'status error';
    return;
  }

  // 加载状态
  statusEl.textContent = '正在润色中...';
  statusEl.className = 'status loading';
  runBtn.disabled = true;
  runBtn.textContent = '润色中...';

  // 模拟后端请求延迟
  setTimeout(function () {
    // 模拟润色结果
    const polished = '【润色完成】\n' + text;

    outputEl.value = polished;

    // 完成状态
    statusEl.textContent = '润色完成';
    statusEl.className = 'status success';
    runBtn.disabled = false;
    runBtn.textContent = '开始润色';

  }, 900);
});