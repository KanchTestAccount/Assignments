// Conditional Statement in TypeScript

let customerName: string = "John Doe";
let creditScore: number = 720;
let income: number = 55000;
let isEmployed: boolean = true;
let debtToIncomeRatio: number = 35;

console.log("Customer Name: " + customerName);

// Step 1: Credit Score Check
if (creditScore > 750) {
    console.log("Loan Approved (Excellent Credit Score)");
}
else if (creditScore >= 650 && creditScore <= 750) {

    // Step 2: Income Check
    if (income >= 50000) {

        // Step 3: Employment Check
        if (isEmployed) {

            // Step 4: Debt-to-Income Ratio Check
            if (debtToIncomeRatio < 40) {
                console.log("Loan Approved");
            } else {
                console.log("Loan Denied (High Debt-to-Income Ratio)");
            }

        } else {
            console.log("Loan Denied (Customer is Unemployed)");
        }

    } else {
        console.log("Loan Denied (Income less than 50000)");
    }

} else {
    console.log("Loan Denied (Low Credit Score)");
}