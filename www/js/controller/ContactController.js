const ContactController = {
    currentContact: null,

    // Initialisation au démarrage
    init: function() {
        ContactModel.findAll(ContactView.renderList, this.handleError);
    },

    // Quand on clique sur un contact
    selectContact: function(id) {
        // Gestion des contacts statiques (ID 1 à 4)
        if (['1', '2', '3', '4'].includes(id)) {
            this.handleStaticContact(id);
        } else {
            ContactModel.findById(id, (contacts) => {
                if (contacts.length > 0) {
                    this.currentContact = contacts[0];
                    ContactView.renderProfile(this.currentContact);
                }
            }, this.handleError);
        }
    },

    handleStaticContact: function(id) {
        let fake = { id: id, organizations: [{name: "ESP"}] };
        if (id === '1') { fake.displayName = "Djim Diouf"; fake.phoneNumbers = [{value: "708684522"}]; fake.photo = "img/Contact3.png"; }
        else if (id === '2') { fake.displayName = "Modou Ndiaye"; fake.phoneNumbers = [{value: "768684522"}]; fake.photo = "img/CONTACT2.png"; }
        else if (id === '3') { fake.displayName = "Adji Fatou DIOP"; fake.phoneNumbers = [{value: "778684522"}]; fake.photo = "img/contact1.jpg"; }
        else if (id === '4') { fake.displayName = "Ndeye Fatou"; fake.phoneNumbers = [{value: "775721658"}]; fake.photo = "img/contact-icon.avif"; }
        
        this.currentContact = fake;
        ContactView.renderProfile(fake);
    },

    // Actions du formulaire
    prepareNewContact: function() {
        this.currentContact = null;
        ContactView.showForm("Nouveau Contact");
    },

    prepareEditContact: function() {
        if (!this.currentContact) return;
        ContactView.showForm("Modifier Contact", this.currentContact);
    },

    save: function() {
        const data = {
            id: document.getElementById('contactId').value,
            name: document.getElementById('fName').value,
            phone: document.getElementById('fPhone').value,
            email: document.getElementById('fEmail').value
        };
        ContactModel.save(data, this.currentContact, () => {
            alert("Succès !");
            location.reload();
        }, this.handleError);
    },

    delete: function() {
        if (!this.currentContact) return;
        if (confirm("Supprimer " + this.currentContact.displayName + " ?")) {
            if (this.currentContact.id.length > 1) { // Contact réel
                ContactModel.delete(this.currentContact, () => location.reload(), this.handleError);
            } else {
                alert("Impossible de supprimer un contact statique.");
            }
        }
    },

    handleError: function(error) {
        alert("Erreur : " + error);
    }
};