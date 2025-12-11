const playlist = [
  { id: 1, title: "Rise", artist: "Hans Zimmer", genre: "Soundtrack", duration: 208 },
  { id: 2, title: "Blinding Lights", artist: "The Weeknd", genre: "Pop", duration: 200 },
  { id: 3, title: "Numb", artist: "Linkin Park", genre: "Rock", duration: 185 },
  { id: 4, title: "Levels", artist: "Avicii", genre: "EDM", duration: 215 },
  { id: 5, title: "Time", artist: "Hans Zimmer", genre: "Soundtrack", duration: 276 }
];

const out = document.getElementById("output");

function showPlaylist() {
  out.textContent = formatPlaylist(playlist);
}

function addNewTrack() {
  const title = prompt("Назва треку:");
  if (!title) return;

  const artist = prompt("Виконавець:");
  if (!artist) return;

  const genre = prompt("Жанр:");
  if (!genre) return;

  const duration = Number(prompt("Тривалість у секундах:"));
  if (isNaN(duration)) return alert("Тривалість повинна бути числом");

  const newTrack = addTrack(title, artist, genre, duration);
  out.textContent = "Додано:\n" + formatTrack(newTrack);
}

function removeTrack() {
  const title = prompt("Введи назву треку для видалення:");
  if (!title) return;

  const removed = removeTrackByTitle(title);
  out.textContent = removed
    ? "Видалено:\n" + formatTrack(removed)
    : "Трек не знайдено";
}

function searchArtist() {
  const artist = prompt("Виконавець:");
  if (!artist) return;

  const res = findTracksByArtist(artist);
  out.textContent = res.length
    ? "Знайдені треки:\n" + formatPlaylist(res)
    : "Нічого не знайдено";
}

function filterGenre() {
  const genre = prompt("Жанр:");
  if (!genre) return;

  const res = filterTracksByGenre(genre);
  out.textContent = res.length
    ? "Треки жанру " + genre + ":\n" + formatPlaylist(res)
    : "Нічого не знайдено";
}

function showTotalDuration() {
  out.textContent = "Загальна тривалість: " + getTotalDuration() + " секунд";
}

function showLongest() {
  out.textContent = "Найдовший трек:\n" + formatTrack(getLongestTrack());
}

function sortAsc() {
  out.textContent = "Сортування за зростанням:\n" + formatPlaylist(sortByDurationAsc());
}

function sortDesc() {
  out.textContent = "Сортування за спаданням:\n" + formatPlaylist(sortByDurationDesc());
}

// ===== Логіка плейлиста =====

function addTrack(title, artist, genre, duration) {
  const id = playlist.length ? playlist[playlist.length - 1].id + 1 : 1;
  const track = { id, title, artist, genre, duration };
  playlist.push(track);
  return track;
}

function removeTrackByTitle(title) {
  const index = playlist.findIndex(
    t => t.title.toLowerCase() === title.toLowerCase()
  );
  if (index === -1) return null;
  return playlist.splice(index, 1)[0];
}

function findTracksByArtist(artist) {
  return playlist.filter(t => t.artist.toLowerCase() === artist.toLowerCase());
}

function filterTracksByGenre(genre) {
  return playlist.filter(t => t.genre.toLowerCase() === genre.toLowerCase());
}

function getTotalDuration() {
  return playlist.reduce((sum, t) => sum + t.duration, 0);
}

function getLongestTrack() {
  return playlist.reduce((max, t) => (t.duration > max.duration ? t : max), playlist[0]);
}

function sortByDurationAsc() {
  return [...playlist].sort((a, b) => a.duration - b.duration);
}

function sortByDurationDesc() {
  return [...playlist].sort((a, b) => b.duration - a.duration);
}

function formatTrack(track) {
  return `${track.id}. ${track.title} — ${track.artist} (${track.genre}), ${track.duration} c`;
}

function formatPlaylist(list) {
  return list.map(formatTrack).join("\n");
}
