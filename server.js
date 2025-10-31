// server.js
require('dotenv').config(); // Load .env file
const mongoose = require('mongoose');
const Person = require('./models/Person');

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error(err));

/* -------------------------------------------------
   CREATE AND SAVE ONE PERSON
--------------------------------------------------*/
const createAndSavePerson = async () => {
    const person = new Person({
        name: 'Fares',
        age: 22,
        favoriteFoods: ['Pizza', 'Burger']
    });

    try {
        const data = await person.save();
        console.log('Person saved:', data);
    } catch (err) {
        console.error(err);
    }
};

/* -------------------------------------------------
   CREATE MANY PEOPLE
--------------------------------------------------*/
const createManyPeople = async (arrayOfPeople) => {
    try {
        const data = await Person.create(arrayOfPeople);
        console.log('People created:', data);
    } catch (err) {
        console.error(err);
    }
};

/* -------------------------------------------------
   FIND BY NAME
--------------------------------------------------*/
const findPeopleByName = async (name) => {
    const result = await Person.find({ name });
    console.log(result);
};

/* -------------------------------------------------
   FIND ONE BY FAVORITE FOOD
--------------------------------------------------*/
const findOneByFood = async (food) => {
    const result = await Person.findOne({ favoriteFoods: food });
    console.log(result);
};

/* -------------------------------------------------
   FIND BY ID
--------------------------------------------------*/
const findPersonById = async (personId) => {
    const result = await Person.findById(personId);
    console.log(result);
};

/* -------------------------------------------------
   FIND, EDIT THEN SAVE
--------------------------------------------------*/
const updatePersonFoods = async (personId) => {
    try {
        const person = await Person.findById(personId);
        person.favoriteFoods.push('Hamburger');
        const updated = await person.save();
        console.log('Updated person:', updated);
    } catch (err) {
        console.error(err);
    }
};

/* -------------------------------------------------
   FIND ONE AND UPDATE
--------------------------------------------------*/
const updateAgeByName = async (personName) => {
    const updated = await Person.findOneAndUpdate(
        { name: personName },
        { age: 20 },
        { new: true }
    );
    console.log('Updated person age:', updated);
};

/* -------------------------------------------------
   DELETE BY ID
--------------------------------------------------*/
const deleteById = async (personId) => {
    const removed = await Person.findByIdAndRemove(personId);
    console.log('Removed person:', removed);
};

/* -------------------------------------------------
   DELETE MANY
--------------------------------------------------*/
const deleteManyMary = async () => {
    const result = await Person.remove({ name: 'Mary' });
    console.log('Deleted result:', result);
};

/* -------------------------------------------------
   CHAIN QUERY HELPERS
--------------------------------------------------*/
const findPeopleWhoLikeBurritos = async () => {
    const result = await Person.find({ favoriteFoods: 'burritos' })
        .sort('name')      // Sort alphabetically by name
        .limit(2)          // Limit results to 2
        .select('-age')    // Exclude age field
        .exec();
    console.log(result);
};

// ✅ Uncomment to test one by one
// createAndSavePerson();
// createManyPeople([{ name: 'Ali', age: 25, favoriteFoods: ['Couscous'] }, { name: 'Mary', age: 30, favoriteFoods: ['Salad'] }]);
// findPeopleByName('Ali');
// findOneByFood('Pizza');
// updatePersonFoods('YOUR_PERSON_ID');
// updateAgeByName('Ali');
// deleteById('YOUR_PERSON_ID');
// deleteManyMary();
// findPeopleWhoLikeBurritos();
