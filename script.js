// Recipe Data
const recipes = [
    {
        id: 1,
        title: "Butter Chicken (Murgh Makhani)",
        category: "dinner",
        image: "http://static.photos/food/640x360/101",
        time: "45 min",
        difficulty: "Medium",
        rating: 4.9,
        reviews: 234,
        calories: 450,
        tags: ["Non-Veg", "Popular", "Creamy"],
        ingredients: ["Chicken", "Tomatoes", "Cream", "Butter", "Spices"],
        description: "Creamy, rich, and flavorful butter chicken made with tender chicken pieces in a tomato-based curry.",
        instructions: [
            "Marinate chicken in yogurt and spices for 30 minutes",
            "Grill or pan-fry chicken until golden",
            "Prepare tomato gravy with butter and cream",
            "Simmer chicken in gravy for 15 minutes",
            "Garnish with fresh cream and coriander"
        ]
    },
    {
        id: 2,
        title: "Masala Dosa",
        category: "breakfast",
        image: "http://static.photos/food/640x360/102",
        time: "30 min",
        difficulty: "Medium",
        rating: 4.8,
        reviews: 189,
        calories: 280,
        tags: ["Veg", "South Indian", "Crispy"],
        ingredients: ["Rice Batter", "Potatoes", "Onions", "Mustard Seeds", "Curry Leaves"],
        description: "Crispy fermented rice crepes filled with spiced potato masala, served with chutney and sambar.",
        instructions: [
            "Prepare dosa batter and ferment overnight",
            "Make potato filling with spices",
            "Spread batter on hot pan in circular motion",
            "Add filling and fold dosa",
            "Serve hot with coconut chutney"
        ]
    },
    {
        id: 3,
        title: "Palak Paneer",
        category: "lunch",
        image: "http://static.photos/food/640x360/103",
        time: "35 min",
        difficulty: "Easy",
        rating: 4.7,
        reviews: 156,
        calories: 320,
        tags: ["Veg", "Healthy", "Gluten-Free"],
        ingredients: ["Spinach", "Paneer", "Onions", "Tomatoes", "Spices"],
        description: "Creamy spinach curry with fresh cottage cheese cubes, packed with iron and protein.",
        instructions: [
            "Blanch spinach and blend into smooth paste",
            "Sauté onions and tomatoes with spices",
            "Add spinach puree and simmer",
            "Add paneer cubes and cook for 5 minutes",
            "Serve with roti or rice"
        ]
    },
    {
        id: 4,
        title: "Biryani",
        category: "dinner",
        image: "http://static.photos/food/640x360/104",
        time: "60 min",
        difficulty: "Hard",
        rating: 4.9,
        reviews: 412,
        calories: 520,
        tags: ["Non-Veg", "Festival", "Rice"],
        ingredients: ["Basmati Rice", "Chicken", "Yogurt", "Saffron", "Spices"],
        description: "Fragrant basmati rice layered with marinated chicken and aromatic spices, slow-cooked to perfection.",
        instructions: [
            "Marinate chicken in yogurt and spices",
            "Parboil rice with whole spices",
            "Layer rice and chicken in pot",
            "Add saffron milk and fried onions",
            "Dum cook for 30 minutes on low heat"
        ]
    },
    {
        id: 5,
        title: "Samosa",
        category: "snacks",
        image: "http://static.photos/food/640x360/105",
        time: "40 min",
        difficulty: "Medium",
        rating: 4.8,
        reviews: 298,
        calories: 180,
        tags: ["Veg", "Fried", "Street Food"],
        ingredients: ["Maida", "Potatoes", "Peas", "Spices", "Oil"],
        description: "Crispy fried pastries filled with spiced potatoes and peas, the perfect tea-time snack.",
        instructions: [
            "Prepare dough with flour and oil",
            "Make spiced potato and pea filling",
            "Roll dough into circles and cut in half",
            "Fill and shape into triangles",
            "Deep fry until golden brown"
        ]
    },
    {
        id: 6,
        title: "Gulab Jamun",
        category: "dessert",
        image: "http://static.photos/food/640x360/106",
        time: "50 min",
        difficulty: "Medium",
        rating: 4.9,
        reviews: 334,
        calories: 240,
        tags: ["Veg", "Sweet", "Festival"],
        ingredients: ["Milk Powder", "Flour", "Sugar", "Cardamom", "Ghee"],
        description: "Soft, melt-in-mouth milk solids dumplings soaked in fragrant sugar syrup.",
        instructions: [
            "Prepare dough with milk powder and flour",
            "Make sugar syrup with cardamom",
            "Shape dough into small balls",
            "Deep fry on low heat until golden",
            "Soak in warm sugar syrup for 2 hours"
        ]
    },
    {
        id: 7,
        title: "Chole Bhature",
        category: "lunch",
        image: "http://static.photos/food/640x360/107",
        time: "45 min",
        difficulty: "Medium",
        rating: 4.7,
        reviews: 267,
        calories: 480,
        tags: ["Veg", "North Indian", "Spicy"],
        ingredients: ["Chickpeas", "Flour", "Onions", "Tomatoes", "Spices"],
        description: "Spicy chickpea curry served with deep-fried bread, a Punjabi delicacy.",
        instructions: [
            "Soak and boil chickpeas until tender",
            "Prepare onion-tomato gravy with spices",
            "Make bhatura dough with yogurt",
            "Deep fry bhaturas until puffed",
            "Serve hot with pickle and onions"
        ]
    },
    {
        id: 8,
        title: "Poha",
        category: "breakfast",
        image: "http://static.photos/food/640x360/108",
        time: "15 min",
        difficulty: "Easy",
        rating: 4.6,
        reviews: 145,
        calories: 220,
        tags: ["Veg", "Quick", "Light"],
        ingredients: ["Flattened Rice", "Peanuts", "Potatoes", "Curry Leaves", "Lemon"],
        description: "Light and fluffy flattened rice seasoned with turmeric, peanuts, and curry leaves.",
        instructions: [
            "Rinse poha and drain water",
            "Temper mustard seeds and curry leaves",
            "Add onions, potatoes, and peanuts",
            "Mix in poha and turmeric",
            "Garnish with coriander and lemon"
        ]
    },
    {
        id: 9,
        title: "Rogan Josh",
        category: "dinner",
        image: "http://static.photos/food/640x360/109",
        time: "55 min",
        difficulty: "Hard",
        rating: 4.8,
        reviews: 198,
        calories: 380,
        tags: ["Non-Veg", "Kashmiri", "Rich"],
        ingredients: ["Lamb", "Yogurt", "Kashmiri Chili", "Spices", "Onions"],
        description: "Aromatic Kashmiri lamb curry with deep red color and rich flavor profile.",
        instructions: [
            "Marinate lamb in yogurt and spices",
            "Sauté onions until golden brown",
            "Add meat and brown on high heat",
            "Add water and simmer until tender",
            "Finish with garam masala and serve"
        ]
    }
];

let currentCategory = 'all';
let displayedRecipes = 6;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderRecipes();
    lucide.createIcons();
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchRecipes(e.target.value);
    });
});

// Render Recipes
function renderRecipes(recipesToRender = recipes.slice(0, displayedRecipes)) {
    const grid = document.getElementById('recipeGrid');
    grid.innerHTML = '';

    recipesToRender.forEach(recipe => {
        const card = createRecipeCard(recipe);
        grid.appendChild(card);
    });

    lucide.createIcons();
}

// Create Recipe Card HTML
function createRecipeCard(recipe) {
    const div = document.createElement('div');
    div.className = 'recipe-card bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 cursor-pointer group';
    div.onclick = () => openRecipeModal(recipe);

    div.innerHTML = `
        <div class="relative overflow-hidden aspect-video">
            <img src="${recipe.image}" alt="${recipe.title}" 
                class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500">
            <div class="absolute top-3 left-3 flex gap-2">
                ${recipe.tags.slice(0, 2).map(tag => `
                    <span class="px-3 py-1 bg-white/90 backdrop-blur text-xs font-semibold rounded-full text-gray-700">
                        ${tag}
                    </span>
                `).join('')}
            </div>
            <button onclick="event.stopPropagation(); toggleFavorite(${recipe.id})" 
                class="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition shadow-md">
                <i data-lucide="heart" class="w-4 h-4 text-gray-600 hover:text-red-500 transition"></i>
            </button>
        </div>
        <div class="p-5">
            <div class="flex items-center justify-between mb-2">
                <div class="flex items-center space-x-1 text-yellow-500">
                    <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                    <span class="text-sm font-semibold text-gray-700">${recipe.rating}</span>
                    <span class="text-xs text-gray-500">(${recipe.reviews})</span>
                </div>
                <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">${recipe.difficulty}</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition">${recipe.title}</h3>
            <p class="text-gray-600 text-sm line-clamp-2 mb-4">${recipe.description}</p>
            <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                <div class="flex items-center space-x-4 text-sm text-gray-500">
                    <div class="flex items-center space-x-1">
                        <i data-lucide="clock" class="w-4 h-4"></i>
                        <span>${recipe.time}</span>
                    </div>
                    <div class="flex items-center space-x-1">
                        <i data-lucide="flame" class="w-4 h-4"></i>
                        <span>${recipe.calories} cal</span>
                    </div>
                </div>
                <button class="text-orange-600 font-semibold text-sm hover:underline">View Recipe →</button>
            </div>
        </div>
    `;

    return div;
}

// Filter by Category
function filterByCategory(category) {
    currentCategory = category;
    
    // Update active state
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');

    let filtered = recipes;
    if (category !== 'all') {
        filtered = recipes.filter(r => r.category === category);
    }
    
    renderRecipes(filtered.slice(0, displayedRecipes));
    
    // Scroll to recipes
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

// Search Recipes
function searchRecipes(query) {
    const lowerQuery = query.toLowerCase();
    const filtered = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(lowerQuery) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery))
    );
    
    renderRecipes(filtered);
}

// Sort Recipes
function sortRecipes() {
    const sortType = document.getElementById('sortSelect').value;
    let sorted = [...recipes];
    
    switch(sortType) {
        case 'popular':
            sorted.sort((a, b) => b.reviews - a.reviews);
            break;
        case 'quickest':
            sorted.sort((a, b) => parseInt(a.time) - parseInt(b.time));
            break;
        default: // newest
            sorted.sort((a, b) => b.id - a.id);
    }
    
    if (currentCategory !== 'all') {
        sorted = sorted.filter(r => r.category === currentCategory);
    }
    
    renderRecipes(sorted.slice(0, displayedRecipes));
}

// Load More
function loadMoreRecipes() {
    displayedRecipes += 3;
    let filtered = recipes;
    if (currentCategory !== 'all') {
        filtered = recipes.filter(r => r.category === currentCategory);
    }
    renderRecipes(filtered.slice(0, displayedRecipes));
    
    if (displayedRecipes >= filtered.length) {
        event.target.style.display = 'none';
    }
}

// Open Recipe Modal
function openRecipeModal(recipe) {
    const modal = document.getElementById('recipeModal');
    const content = document.getElementById('modalContent');
    
    content.innerHTML = `
        <div class="relative">
            <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-64 md:h-96 object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute bottom-4 left-4 md:bottom-8 md:left-8 text-white">
                <div class="flex gap-2 mb-2">
                    ${recipe.tags.map(tag => `
                        <span class="px-3 py-1 bg-white/20 backdrop-blur text-xs font-semibold rounded-full">
                            ${tag}
                        </span>
                    `).join('')}
                </div>
                <h2 class="text-2xl md:text-4xl font-bold mb-2">${recipe.title}</h2>
                <div class="flex items-center space-x-4 text-sm">
                    <span class="flex items-center"><i data-lucide="clock" class="w-4 h-4 mr-1"></i> ${recipe.time}</span>
                    <span class="flex items-center"><i data-lucide="bar-chart" class="w-4 h-4 mr-1"></i> ${recipe.difficulty}</span>
                    <span class="flex items-center"><i data-lucide="star" class="w-4 h-4 mr-1"></i> ${recipe.rating} (${recipe.reviews} reviews)</span>
                </div>
            </div>
        </div>
        
        <div class="p-6 md:p-8">
            <div class="grid md:grid-cols-3 gap-8">
                <div class="md:col-span-2 space-y-6">
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Description</h3>
                        <p class="text-gray-600 leading-relaxed">${recipe.description}</p>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-4">Instructions</h3>
                        <div class="space-y-4">
                            ${recipe.instructions.map((step, index) => `
                                <div class="flex gap-4">
                                    <div class="flex-shrink-0 w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm">
                                        ${index + 1}
                                    </div>
                                    <p class="text-gray-700 mt-1">${step}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="flex gap-4 pt-4">
                        <button onclick="showToast('Recipe saved to favorites!')" class="flex-1 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition flex items-center justify-center space-x-2">
                            <i data-lucide="heart" class="w-5 h-5"></i>
                            <span>Save Recipe</span>
                        </button>
                        <button onclick="showToast('Link copied to clipboard!')" class="px-6 py-3 border-2 border-gray-300 rounded-full hover:border-orange-600 hover:text-orange-600 transition">
                            <i data-lucide="share-2" class="w-5 h-5"></i>
                        </button>
                        <button onclick="window.print()" class="px-6 py-3 border-2 border-gray-300 rounded-full hover:border-orange-600 hover:text-orange-600 transition">
                            <i data-lucide="printer" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
                
                <div class="space-y-6">
                    <div class="bg-orange-50 rounded-2xl p-6">
                        <h3 class="font-bold text-gray-900 mb-4">Ingredients</h3>
                        <ul class="space-y-3">
                            ${recipe.ingredients.map(ing => `
                                <li class="flex items-center space-x-3 text-gray-700">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span>${ing}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    
                    <div class="bg-gray-50 rounded-2xl p-6">
                        <h3 class="font-bold text-gray-900 mb-4">Nutrition Info</h3>
                        <div class="space-y-3 text-sm">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Calories</span>
                                <span class="font-semibold">${recipe.calories} kcal</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Protein</span>
                                <span class="font-semibold">18g</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Carbs</span>
                                <span class="font-semibold">32g</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Fat</span>
                                <span class="font-semibold">14g</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('recipeModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Toggle Favorite
function toggleFavorite(id) {
    showToast('Added to favorites!');
    const btn = event.currentTarget;
    const icon = btn.querySelector('i');
    icon.classList.toggle('fill-red-500');
    icon.classList.toggle('text-red-500');
}

// Show Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Handle Subscribe
function handleSubscribe(e) {
    e.preventDefault();
    showToast('Successfully subscribed to newsletter!');
    e.target.reset();
}

// Scroll to Recipes
function scrollToRecipes() {
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});