const API = "http://localhost:3000"

// Show status message
function showStatus(message, type) {
  const status = document.getElementById("status")
  status.textContent = message
  status.className = `status ${type}`
  setTimeout(() => status.className = "status", 3000)
}

// Load all users
async function loadUsers() {
  try {
    const res = await fetch(`${API}/users`)
    const users = await res.json()
    const tbody = document.getElementById("userList")

    if (users.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#888">No users yet</td></tr>`
      return
    }

    tbody.innerHTML = users.map(u => `
      <tr>
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>
          <button class="btn-edit" onclick="openEdit(${u.id}, '${u.name}', '${u.email}')">Edit</button>
          <button class="btn-delete" onclick="deleteUser(${u.id})">Delete</button>
        </td>
      </tr>
    `).join("")
  } catch (err) {
    showStatus("Cannot connect to backend", "error")
  }
}

// Add user
async function addUser() {
  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()

  if (!name || !email) {
    showStatus("Please fill in both fields", "error")
    return
  }

  await fetch(`${API}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  })

  document.getElementById("name").value = ""
  document.getElementById("email").value = ""
  showStatus("User added!", "success")
  loadUsers()
}

// Delete user
async function deleteUser(id) {
  if (!confirm("Delete this user?")) return

  await fetch(`${API}/users/${id}`, { method: "DELETE" })
  showStatus("User deleted", "success")
  loadUsers()
}

// Open edit modal
function openEdit(id, name, email) {
  document.getElementById("editId").value = id
  document.getElementById("editName").value = name
  document.getElementById("editEmail").value = email
  document.getElementById("modalOverlay").classList.add("active")
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active")
}

// Save edit
async function saveEdit() {
  const id = document.getElementById("editId").value
  const name = document.getElementById("editName").value.trim()
  const email = document.getElementById("editEmail").value.trim()

  await fetch(`${API}/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  })

  closeModal()
  showStatus("User updated!", "success")
  loadUsers()
}

loadUsers()