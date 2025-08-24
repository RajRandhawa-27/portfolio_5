First check that there is only a single page and all the components are being rendered in that page.
In each of the component make sure the data is being shown dynamically, nothing should be static not even the title. It has to be imported from data folder's component's data file.
Check and create proper ts interfaces if required. Give proper definition.
Make sure that any element that is being rendered in the component must render only if it's corresponding data is present. For example: if name is being shown in h1 then make sure that name is present in data && <h1> is rendered. Apply this to every component
In each of the data fie we maintain a isRequired boolean field if is required is true and it has data in the file than only the component render's the data and then only the maini page would render the components.
A reference metadata.json file is present in the dir to understand the structure, make sure that you maintain a similar structure in all the data file, it's not that you have to rename all the fields as per the metadata but you need to make sure that the pattern matches. Also update the metadata json file in reference to this project and it's data folder, keep everything in structure like if there is an array you need to define the structure and add the data for it's field.
For the navbar we need to follow the same rule only show those items whose isRequired is true and it's data file is not empty.
For the contact section, maintain a field of showForm, if it is true then show the contact form to write the name, email and other fields.
Also make sure that user has atleast any of the contact method, which means  if in the contact section there is Email, phone, telegram and atleast any one of the field has the data then only we show the form. This means that the contact form relies on two condition showForm and either one of the contact data s available. And if all three of them are available then create a popup for the user to select which contact method does it needs to choose. if the current user selects email then use the owner's email address as "To" and draft a predefined mail with the context added in the message box, similar with whatsapp and telegram. Redirect to user's whatsapp number with the predefined text and the entered information and for telegram use the @username.
In the project make sure that the icon is not dependent directly on any data, becasue data is dynamic and it can change so use some generic icons that may fit with any data.


Now the next think to do in ths project would be no not use icon from the data file. Also try not to keep the icon and if you are keeping the icon then it must be unified as the data wont be same everytime. No direct dependencies on icon in any component



