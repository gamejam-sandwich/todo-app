import { useState, useEffect } from 'react';
import './Meals.css';

import fruit from '../assets/apple.svg';
import protein from '../assets/chicken.svg';
import carb from '../assets/bread.svg';
import drink from '../assets/coffee.svg';
import sweet from '../assets/icecream.svg';

export default function Meals() {
    // Loading meals from localStorage
    const [meals, setMeals] = useState(() => {
        const savedMeals = localStorage.getItem('my_meals');
        return savedMeals ? JSON.parse(savedMeals) : [];
    });

    // Form input states
    const [mealType, setMealType] = useState('');
    const [foodName, setFoodName] = useState('');
    const [calories, setCalories] = useState('');
    const [category, setCategory] = useState('');

    // Save to localstorage upon update
    useEffect(() => {
        localStorage.setItem('my_meals', JSON.stringify(meals));
    }, [meals]);

    function handleAddMeal(e) {
        e.preventDefault();
        if(!foodName.trim()) return;

        const newMeal = {
            mType: mealType,
            name: foodName,
            cals: calories,
            cat: category,
            eaten: false
        };

        setMeals([...meals, newMeal]);
        setMealType('');
        setFoodName('');
        setCalories('');
        setCategory('');
    }

    return(
        <div className='meals-container'>
            <header>
                <h1>My Meals</h1>
                <span className="bear-face">ʕ •ᴥ• ʔ</span>
            </header>

            <form className='meals-form' onSubmit={handleAddMeal} style={{marginBottom: '1rem'}}>
                <select
                    className='meals-select'
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value)}
                >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                </select>
                <input
                    className='foodname-input'
                    type="text"
                    placeholder="Breadstick"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                />
                <input
                    className='calories-input'
                    type="number"
                    placeholder="150 cal"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                />
                <div className='category-buttons'>
                    //TODO: add button attributes and smth about key/id in the JSON...
                    <button
                        type="button"
                    >
                        <img src={fruit} alt={"Fruit"} width="24" height="24" />
                    </button>
                    <button
                        type="button"
                    >
                        <img src={protein} alt={"Protein"} width="24" height="24" />
                    </button>
                    <button
                        type="button"
                    >
                        <img src={carb} alt={"Carb"} width="24" height="24" />
                    </button>
                    <button
                        type="button"
                    >
                        <img src={drink} alt={"Drink"} width="24" height="24" />
                    </button>
                    <button
                        type="button"
                    >
                        <img src={sweet} alt={"Sweets"} width="24" height="24" />
                    </button>
                </div>
                <button
                    type="submit"
                    onClick={handleAddMeal}
                >
                    Submit
                </button>
            </form>
        </div>
    )
}