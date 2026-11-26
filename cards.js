"use strict";

const IT_TOPICS = {
  support: "IT-поддержка",
  network: "Сети",
  security: "Безопасность",
  development: "Разработка",
  hardware: "Оборудование",
};

const IT_CARDS = [
  ["stoerung", "support", "die Störung", "сбой", "Die Störung betrifft den Drucker in der Buchhaltung.", "Сбой затронул принтер в бухгалтерии."],
  ["ticket", "support", "das Ticket", "заявка в поддержку", "Ich habe ein Ticket für das Problem erstellt.", "Я создал заявку по этой проблеме."],
  ["ursache", "support", "die Ursache", "причина", "Wir suchen nach der Ursache des Fehlers.", "Мы ищем причину ошибки."],
  ["warteschlange", "support", "die Warteschlange", "очередь", "Der Druckauftrag steckt in der Warteschlange fest.", "Задание на печать застряло в очереди."],
  ["beheben", "support", "einen Fehler beheben", "устранить ошибку", "Wir konnten den Fehler heute beheben.", "Нам удалось устранить ошибку сегодня."],
  ["netzwerk", "network", "das Netzwerk", "сеть", "Der Computer ist mit dem Netzwerk verbunden.", "Компьютер подключён к сети."],
  ["verbindung", "network", "die Verbindung", "соединение", "Die Verbindung zum Server wurde unterbrochen.", "Соединение с сервером прервалось."],
  ["ip", "network", "die IP-Adresse", "IP-адрес", "Welche IP-Adresse hat der Drucker?", "Какой IP-адрес у принтера?"],
  ["erreichbar", "network", "erreichbar", "доступный по сети", "Der Server ist vom Büro-PC aus erreichbar.", "Сервер доступен с рабочего ПК."],
  ["netzkabel", "network", "das Netzwerkkabel", "сетевой кабель", "Prüfe, ob das Netzwerkkabel richtig eingesteckt ist.", "Проверь, правильно ли подключён сетевой кабель."],
  ["sicherung", "security", "die Datensicherung", "резервное копирование данных", "Die Datensicherung läuft jede Nacht.", "Резервное копирование запускается каждую ночь."],
  ["zugriff", "security", "der Zugriff", "доступ", "Ich brauche Zugriff auf den Ordner.", "Мне нужен доступ к папке."],
  ["berechtigung", "security", "die Berechtigung", "право доступа", "Für diese Datei fehlt mir die Berechtigung.", "У меня нет прав на доступ к этому файлу."],
  ["passwort", "security", "das Kennwort", "пароль", "Das neue Kennwort muss mindestens zwölf Zeichen haben.", "В новом пароле должно быть не менее двенадцати символов."],
  ["wiederherstellen", "security", "Daten wiederherstellen", "восстановить данные", "Wir stellen die Daten aus der letzten Sicherung wieder her.", "Мы восстанавливаем данные из последней резервной копии."],
  ["quellcode", "development", "der Quellcode", "исходный код", "Der Quellcode liegt im Repository.", "Исходный код находится в репозитории."],
  ["anforderung", "development", "die Anforderung", "требование", "Diese Anforderung steht in der Aufgabenbeschreibung.", "Это требование указано в описании задачи."],
  ["datenbank", "development", "die Datenbank", "база данных", "Die Anwendung speichert die Einträge in einer Datenbank.", "Приложение хранит записи в базе данных."],
  ["schnittstelle", "development", "die Schnittstelle", "интерфейс взаимодействия", "Die Schnittstelle liefert die Daten als JSON.", "Интерфейс возвращает данные в формате JSON."],
  ["testfall", "development", "der Testfall", "тестовый сценарий", "Der Testfall prüft eine ungültige Eingabe.", "Тестовый сценарий проверяет обработку некорректного ввода."],
  ["arbeitsspeicher", "hardware", "der Arbeitsspeicher", "оперативная память", "Der Rechner hat 16 Gigabyte Arbeitsspeicher.", "В компьютере 16 гигабайт оперативной памяти."],
  ["festplatte", "hardware", "die Festplatte", "жёсткий диск", "Auf der Festplatte ist kaum noch Platz.", "На жёстком диске почти не осталось места."],
  ["treiber", "hardware", "der Treiber", "драйвер", "Wir installieren den Treiber für den Drucker.", "Мы устанавливаем драйвер принтера."],
  ["anschluss", "hardware", "der Anschluss", "разъём", "Der Monitor ist am richtigen Anschluss angeschlossen.", "Монитор подключён к нужному разъёму."],
  ["neustart", "hardware", "der Neustart", "перезагрузка", "Nach dem Neustart wird der Monitor erkannt.", "После перезагрузки система распознаёт монитор."],
].map(([id, topic, term, translation, example, exampleRu]) => ({ id, topic, term, translation, example, exampleRu }));

if (typeof module === "object" && module.exports) module.exports = { IT_TOPICS, IT_CARDS };
