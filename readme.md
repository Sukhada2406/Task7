Task 7: Fetch and Display Data from a Public API Using Fetch API

🎯 Objective
The goal of this task is to use JavaScript's Fetch API to get user data from a public API and display it dynamically on a webpage.


🛠️ Tools & Technologies
HTML – Page structure  
CSS – Styling and responsive layout (Flexbox/Grid)  
JavaScript (Fetch API) – Fetching and displaying API data  
Chrome Browser – Testing and debugging  
VS Code – Development  


📌 Steps Performed
1. Created HTML structure  
   - Added a container (#user-container) to display user cards.  
   - Added a button (Reload Data) to refetch data.  
   - Included error-message div to handle errors.  

2. Styled with CSS  
   - Designed user cards with background, padding, and box-shadow.  
   - Used Grid/Flexbox for responsive layout.  
   - Styled button for user interaction.  

3. Implemented Fetch API in JavaScript  
   - Used fetch() to call:  
   - https://jsonplaceholder.typicode.com/users  
   - Parsed JSON response.  
   - Displayed name, email, and address of each user inside a card.  

4. Added Error Handling  
   - Used .catch() to show error messages if the API request fails.  
   - Tested error handling by disabling the internet connection.  

5. Reload Button  
   Added an event listener to the Reload button to re-fetch and refresh the data.  


📷 Output Preview
- User cards are displayed in a flex layout.  
- Reload button refetches API data.  
- Error message appears when the network is disconnected.  
