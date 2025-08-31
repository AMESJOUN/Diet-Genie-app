export async function readPdf(pdfDataUri: string): Promise<string> {
    // This is a mock implementation because a real PDF reader is not available.
    // It returns a hardcoded diet plan text.
    console.log("Mock PDF read for URI:", pdfDataUri.substring(0, 50) + "...");

    return `
    My Awesome Diet Plan

    Breakfast:
    - Scrambled Eggs with Spinach
    - Ingredients: 3 large eggs, 1 cup spinach, 1 tbsp olive oil, salt, pepper
    - Calories: 350
    - Protein: 25g, Fat: 25g, Carbs: 5g

    - Oatmeal with Berries
    - Ingredients: 1/2 cup rolled oats, 1 cup water, 1/2 cup mixed berries, 1 tbsp honey
    - Calories: 300
    - Protein: 10g, Fat: 5g, Carbs: 55g
    
    Lunch:
    - Grilled Chicken Salad
    - Ingredients: 150g grilled chicken breast, 2 cups mixed greens, 1/2 cucumber, 1/4 cup cherry tomatoes, 2 tbsp vinaigrette
    - Calories: 450
    - Protein: 40g, Fat: 25g, Carbs: 15g

    - Quinoa Bowl
    - Ingredients: 1 cup cooked quinoa, 1/2 cup black beans, 1/2 cup corn, 1/4 avocado, lime juice
    - Calories: 400
    - Protein: 15g, Fat: 15g, Carbs: 50g

    Dinner:
    - Salmon with Roasted Vegetables
    - Ingredients: 150g salmon fillet, 1 cup broccoli, 1 cup carrots, 1 tbsp olive oil
    - Calories: 500
    - Protein: 35g, Fat: 30g, Carbs: 20g

    - Lentil Soup
    - Ingredients: 1 cup lentils, 4 cups vegetable broth, 1 onion, 2 carrots, 2 celery stalks
    - Calories: 350
    - Protein: 20g, Fat: 5g, Carbs: 60g
    `;
}
