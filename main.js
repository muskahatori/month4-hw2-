function fakeApiServer(message) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (message.length > 20) {
        reject(new Error("Сообщение слишком длинное для SMS"));
      } else {
        resolve({ status: 200, text: message });
      }
    }, 1000);
  });
}

function sendNotification(message) {
  if (message === "") {
    throw new Error("Текст уведомления не может быть пустым");
  }
  return fakeApiServer(message);
}

Promise.resolve()
  .then(() => sendNotification("Привет!"))
  .then((response) => console.log("Успешно отправлено!", response))
  .catch((error) => console.log("Ошибка отправки:", error.message))
  .finally(() => console.log("Очистка буфера отправки."));

Promise.resolve()
  .then(() => sendNotification(""))
  .then((response) => console.log("Успешно отправлено!", response))
  .catch((error) => console.log("Ошибка отправки:", error.message))
  .finally(() => console.log("Очистка буфера отправки."));

Promise.resolve()
  .then(() => sendNotification("Приветик! Как твои дела? Что делаешь?"))
  .then((response) => console.log("Успешно отправлено!", response))
  .catch((error) => console.log("Ошибка отправки:", error.message))
  .finally(() => console.log("Очистка буфера отправки."));