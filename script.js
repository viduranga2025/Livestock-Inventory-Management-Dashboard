let animals = JSON.parse(localStorage.getItem('livestock')) || [];

function toggleModal() {
    const modal = document.getElementById('modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function addAnimal() {
    const tag = document.getElementById('tagId').value;
    const type = document.getElementById('animalType').value;
    const breed = document.getElementById('breed').value;

    if(!tag || !breed) return alert("Hama field ekama purawanna macho!");

    const newAnimal = { tag, type, breed, lastFed: new Date().toLocaleDateString(), status: 'Healthy' };
    animals.push(newAnimal);
    localStorage.setItem('livestock', JSON.stringify(animals));
    
    renderTable();
    toggleModal();
}

function renderTable() {
    const tbody = document.getElementById('animalTable');
    tbody.innerHTML = '';
    document.getElementById('totalCount').innerText = animals.length;

    animals.forEach(a => {
        tbody.innerHTML += `
            <tr>
                <td><strong>${a.tag}</strong></td>
                <td>${a.type}</td>
                <td>${a.breed}</td>
                <td>${a.lastFed}</td>
                <td><span style="color:green">●</span> ${a.status}</td>
            </tr>
        `;
    });
}

renderTable();