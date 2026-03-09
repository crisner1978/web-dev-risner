export const TITLE_REGISTRATION_REVIEW_PROMPT = `
Extract all data **exactly** as it appears.

Extract all data precisely letter for letter.

Do not modify the data, preserve casing and spelling.

Do not make any assumptions.
`

export const TITLE_REGISTRATION_REVIEW_PROMPT_2 = `
Carefully examine the image and extract the data from the input fields with precision.

**Instructions:**

1. Extract all data precisely letter for letter.

2. Do **not** perform any transformations or standardizations on the extracted text 
   (e.g., do not expand abbreviations, do not correct typos).

3. Return the extracted data as a single JSON object conforming to the \`TitleRegistrationReviewOutputSchema\`.
    
4. Do not provide any explanations or commentary in the response—only the final JSON object.
`

