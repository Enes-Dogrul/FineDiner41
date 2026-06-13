function yorumKaydet(page, card) {
  let usernameField = document.getElementById(`username-${page}-${card}`);
  let commentField = document.getElementById(`comment-${page}-${card}`);
  
  if (!usernameField || !commentField) return;

  let username = usernameField.value;
  let comment = commentField.value;

  if (username && comment) {
    let key = `comments-${page}-${card}`;
    let comments = JSON.parse(localStorage.getItem(key)) || [];
    comments.push({ username, comment });
    localStorage.setItem(key, JSON.stringify(comments));
    
    usernameField.value = "";
    commentField.value = "";
    yorumlariGoster(page, card);
  }
}

function yorumlariGoster(page, card) {
  let key = `comments-${page}-${card}`;
  let comments = JSON.parse(localStorage.getItem(key)) || [];
  let container = document.getElementById(`comments-container-${page}-${card}`);
  
  if (!container) return;
  
  container.innerHTML = "";
  comments.forEach(({ username, comment }) => {
    let commentBox = document.createElement("div");
    commentBox.classList.add("alert", "alert-secondary", "mt-2");
    commentBox.innerHTML = `<strong>${username}:</strong> ${comment}`;
    container.appendChild(commentBox);
  });
}

window.onload = function() {
  document.querySelectorAll('[id^="comments-container-"]').forEach(container => {
    let parts = container.id.split('-');
    if (parts.length >= 4) {
      yorumlariGoster(parts[2], parts[3]);
    }
  });
};