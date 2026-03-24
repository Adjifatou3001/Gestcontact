const ContactModel = {
    // Récupérer tous les contacts du téléphone
    findAll: function(onSuccess, onError) {
        let options = new ContactFindOptions();
        options.multiple = true;
        options.hasPhoneNumber = true;
        let fields = ['*'];
        navigator.contacts.find(fields, onSuccess, onError, options);
    },

    // Trouver un contact spécifique par son ID
    findById: function(id, onSuccess, onError) {
        let options = new ContactFindOptions();
        options.filter = id + "";
        options.multiple = false;
        let fields = ['*'];
        navigator.contacts.find(fields, onSuccess, onError, options);
    },

    // Sauvegarder (Créer ou Modifier)
    save: function(contactData, existingContact, onSuccess, onError) {
        let contact = (contactData.id && contactData.id.length > 1) 
                      ? existingContact 
                      : navigator.contacts.create();
        
        contact.displayName = contactData.name;
        contact.nickname = contactData.name;
        contact.phoneNumbers = [new ContactField('mobile', contactData.phone, true)];
        contact.emails = [new ContactField('home', contactData.email, false)];

        contact.save(onSuccess, onError);
    },

    // Supprimer
    delete: function(contact, onSuccess, onError) {
        contact.remove(onSuccess, onError);
    }
};