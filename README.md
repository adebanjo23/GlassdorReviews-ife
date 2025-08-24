npm run dev – Start development server
npm run build – Build for production
npm run start – Start production server

This is a dashboard for users to search/check for companies and their reviews, a user is able to do the following:
1- search for a company
2- see the comapny reviews
3- add to the company review
4- choose a company to tract its review in selected time interval

The entirety of the app will not be run using database instead it will be using data stored in data directory using JSON format

Starting:
Reactjs framework- Nextjs is use for the development of the app, shadcn ui and Tailwindcss for styling
A third-party api with 2 endpoints have been provided, which will be consume as:
A landing dashboard page will be created which will contain a search bar for the user to enter his desired company name, once the name has been entered: the company name will be passed to a function(it will be responsible for communicating with one of the api provided and receive and parse for a React Component to display the relevant details to the user). The display card will also have 2 action buttons - the first will navigate the user to a page to show the comprehensive reviews of the selected company(a dynamic page is used in this that will communicate with the second third-party api for the review infomation), the second will let the user track the company(the tracking will be done by using the infomation collected from the user, like the time interval that will be passed to function that will be calling the api at every set interval to notify the user)

There are still a lot to be done on the app, such as:
Adding prefix/fuzzy search as the user is typing to bring out suggestion
Adding debouce to the search function to prevent excessive api calls
Adding proper types for typescript for better security
Designing a good UI for better aesthetics
Adding some error handling function for edge cases
and so on.
