# Enhancements

### Backlog

- [ ] Introduce bank statement upload capability wherein the user is able to upload bank statements and the system can automatically detect expenses vs income and then allows the user to sort and categorize each. This will potentially use AI in the future to auto sort categories but for the first iteration it will need to use some sort of file parsing library. I will provide a sample bank statement for the app to understand the format. The parsing need only work for the current users (me) bank statement format yet. Support for other bank statement formats may or may not be added in the future.

### Next up

- [ ] This app doesn't offer much utility if the user can't connect their bank account or at a minimum at least upload bank statements and have them be sorted into expenses and income (preferably categories as well, but that might be a stretch for now). I can provide a PDF example of a bank statement if that would be helpful. i would look to you to help me decide on the tech to use. I skew towards a JS solutuon so we can run it all locally for now, but if python is the obvious choice we can set up a server for that too. I think to start we should just focus on proving that we can process the file in a meaningful way and return a JSON object or array of object containing all the transactions in a way tat allows us to persist them to the db

### Bugs

### Complete

- [x] Add transaction filtering by category with clear filter option
- [x] Add toast notifications for better user feedback instead of alert() calls
- [x] ~~Add keyboard shortcuts for common actions (Ctrl+N for new transaction, etc.)~~ (Removed due to browser hotkey conflicts)
- [x] Refactor transaction creation to use dialogs instead of separate pages (better UX with toasts)
- [x] Add category for business expenses to expenses form
- [x] Give the user the ability to edit their transactions/income in a dialog just like the delete functionality. The edit option should also be accessed via the actions dropdown menu on the table rows. If you can repurpose the existing forms used for the initial creation of transactions and income then do so, but if it is easier for them to be two seperate forms that is fine as well
- [x] Refactor all forms to use react-hook-form with zod for validation. This should help eliminate the need for so many useState instances to handle form state and introduce client and server side validation. When creating validation error messages and deciding on how to display them in the UI please keep in mind this app is designed for those with autism. Messages and their ui should be helpful, clear, light hearted, and easy to read/understand while honoring the theme color pallete and adherence to radix themes only
- [x] Dates aren't working correctly. When the user creates/edits a transaction or income the preloaded date shown in the date picker is one day ahead of the current date, however if the user leaves the date as is (i.e. 1 day ahead) when the transaction or income is saved the date shows in the table as the correct day (i.e. todays date no longer one day ahead)
