import { program } from "commander";
import contactsService from "./contacts.js";
program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

// TODO: рефакторити
async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
      const contacts = await contactsService.listContacts()
      console.table(contacts);

      
      break;

    case "get":
      // ... id
      const contact = await contactsService.getContactById(id)
      console.log(contact);
      break;

    case "add":
      // ... name email phone
      const addContact = await contactsService.addContact(name, email, phone)
      console.log(addContact)
      break;

    case "remove":
      // ... id
      const removeContact = await contactsService.removeContact(id)
      console.log(removeContact);
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);