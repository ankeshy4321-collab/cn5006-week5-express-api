# CN5006 Week 5 - Express REST API

Ankesh Yadav | 3226479 | Lab Group 24

An Express.js app that serves REST API routes, reads a JSON file, handles two HTML forms and
uses Mongoose to work with a local MongoDB database (YadavWeek5 on port 27019).

## Run it
```
npm install
node index.js
```
Then open http://localhost:5065/routes

## Portfolio endpoints
| Route | Function used |
|---|---|
| /members/load-sample | insertMany() |
| /members/women-over-30 | findFemalesOver30() |
| /members/total | countDocuments() |
| /members/raise/:city/:amount | updateManyPersons() |
| /members/remove-older-than/:age | deleteManyPersons() |
