if (location.protocol === 'file:') {
  document.addEventListener('DOMContentLoaded', () => {
    const message = document.getElementById('message')
    message.classList.remove('loading')
    message.textContent = '请通过本地 HTTP 预览或部署后的 HTTPS 地址打开贺卡。'
    const link = document.createElement('a')
    link.href = 'http://127.0.0.1:8786/?style=purple'
    link.textContent = '打开本地预览'
    link.style.color = '#efd59c'
    message.append(document.createElement('br'),link)
  })
}
