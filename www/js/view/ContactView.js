const ContactView = {
    // Affiche la liste des contacts sur la page d'accueil
    renderList: function(contacts) {
        let contactItems = '';
        contacts.forEach(contact => {
            let phone = (contact.phoneNumbers && contact.phoneNumbers.length > 0) 
                        ? contact.phoneNumbers[0].value : "N/A";

            contactItems += `
                <li>
                    <a href="#profilePage" onclick="ContactController.selectContact('${contact.id}')">
                        <img src="img/contact-icon.avif">
                        <h2>${contact.displayName || "Sans nom"}</h2>
                        <p>${phone}</p>
                    </a>
                </li>`;
        });
        $('#contactList').append(contactItems).listview('refresh');
    },

    // Remplit la page de profil avec les détails
    renderProfile: function(contact) {
        document.getElementById('pName').innerText = contact.displayName || "Inconnu";
        document.getElementById('pHeader').innerText = "Profil de " + (contact.displayName || "");
        
        let tel = (contact.phoneNumbers && contact.phoneNumbers.length > 0) ? contact.phoneNumbers[0].value : "N/A";
        document.getElementById('pTelPetit').innerText = tel;
        document.getElementById('pTel').innerText = tel;
        
        let email = (contact.emails && contact.emails.length > 0) ? contact.emails[0].value : "Non renseigné";
        document.getElementById('pEmail').innerText = email;

        // Gestion de l'image
        document.getElementById('pImg').src = contact.photo || "img/contact-icon.avif";
        
        $('#pList').listview('refresh');
    },

    // Prépare et affiche le formulaire d'ajout/modification
    showForm: function(title, contact = null) {
        document.getElementById('formTitle').innerText = title;
        document.getElementById('contactId').value = contact ? contact.id : "";
        document.getElementById('fName').value = contact ? contact.displayName : "";
        document.getElementById('fPhone').value = (contact && contact.phoneNumbers) ? contact.phoneNumbers[0].value : "";
        document.getElementById('fEmail').value = (contact && contact.emails) ? contact.emails[0].value : "";
        
        $(':mobile-pagecontainer').pagecontainer('change', '#addPage');
    }
};