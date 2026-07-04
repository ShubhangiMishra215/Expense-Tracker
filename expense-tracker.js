const fs = require('fs')

const commands = process.argv[2]
const commandArgs = process.argv.slice(3)

function loadExpense(){
    if(!fs.existsSync('expense.json')){
        return[]
    }
    const readArgs = fs.readFileSync('expense.json', 'utf8')
    const expense = JSON.parse(readArgs)
    return expense
    
}

function loadBudget(){
    if(!fs.existsSync('budget.json')){
        return{}
    }
    const readArgs = fs.readFileSync('budget.json', 'utf-8')
    const budget = JSON.parse(readArgs)
    return budget
}

function saveExpense(expense){
    const json = JSON.stringify(expense, null,2)
    fs.writeFileSync('expense.json',json)
}

function saveBudget(budgets){
   const json = JSON.stringify(budgets, null, 0)
   fs.writeFileSync('budget.json',json) 
}

function findId(expenses){
    if(expenses.length === 0){
        return 1;
    }
    else{
        const ids = expenses.map(expense => expense.id)
        const maxIds = Math.max(...ids)
        return maxIds+1
    }
}

function findIndex(id, expenses){
    const index = expenses.findIndex(item=> item.id === parseInt(id));
    return index
}

function addExpense(description, amount, category){
    if(!description){
        console.log("Error: Please provide an expense description")
        return;
    }
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
        console.log("Error: Please provide a valid amount.");
        return;
    }
    const expenses = loadExpense();
    const newExpense = {
        id: findId(expenses),
        date: new Date().toISOString().split("T")[0],
        description: description,
        amount: amt,
        category: category || "uncategorized",
    }
    expenses.push(newExpense)
    saveExpense(expenses)
    checkBudget(newExpense.date,expenses)
    console.log(`Expense added successfully (ID: ${newExpense.id})`)
}

function updateExpenses(id, newDescription, newAmount, newCategory){
    if(!id){
        console.log("Error: please provide a valid id")
        return
    }
    if(!newDescription){
        console.log("Error: please provide a valid description")
        return
    }
    const amt = parseFloat(newAmount);
    if (isNaN(amt) || amt <= 0) {
        console.log("Error: Please provide a valid amount.");
        return;
    }
    const expenses = loadExpense()
    const index = findIndex(id,expenses)
     
    if(index==-1){
        console.log("No task found")
    }else{
        expenses[index].description = newDescription
        expenses[index].amount = amt
        expenses[index].date = new Date().toISOString().split("T")[0]
        if(newCategory){
            expenses[index].category = newCategory
        }
        saveExpense(expenses)
        checkBudget(expenses[index].date,expenses)
        console.log("Tasks updated successfully")
    }
}

function listExpenses(category){
    const expenses = loadExpense()
    const filtered = category
        ? expenses.filter(e => e.category && e.category.toLowerCase() === category.toLowerCase())
        : expenses
    console.table(filtered)
}

function summaryExpenses(month){
    let total = 0
    const expenses = loadExpense()
    expenses.forEach(element => {
        const expenseMonth = new Date(element.date).getMonth()+1
        if(!month || expenseMonth === parseInt(month)){
            total += element.amount
        }
        
    });
    if(month){
        console.log(`Total expenses for ${month}: $${total}`)
    }
    else{
        console.log(`Amount: $${total}`)
    }
    
}

function deleteExpense(id){
    if(!id){
        console.log("Error : please provide a id")
        return
    }
    const expenses = loadExpense()
    const index = findIndex(id, expenses)
    if(index == -1){
        console.log("Task not found")
    }
    else{
        expenses.splice(index,1);
        saveExpense(expenses)
        console.log("Expense deleted successfully")
    }
}

function setBudget(month, amount){
    if(!month){
        console.log("Error: please provide a month")
        return
    }
    const amt = parseFloat(amount)
    if(isNaN(amt) || amt<=0){
        console.log("Error: Please provide a valid amount")
        return
    }
    const budgets = loadBudget()
    const year = new Date().getFullYear()
    budgets[`${year}-${month}`] = amt
    saveBudget(budgets)
    console.log("Budget saved successfully")
}

function checkBudget(dateStr, expenses){
       
    const month = new Date(dateStr).getMonth()+1
    const year = new Date(dateStr).getFullYear()
    const key = `${year}-${month}`
    const budgets = loadBudget()
    const budgetLimit = budgets[key]
    if(!budgetLimit){
        return
    }
    let total = 0
    expenses.forEach(element=>{
        const expenseMonth = new Date(element.date).getMonth()+1
        const expenseYear = new Date(element.date).getFullYear()
        if(expenseMonth === parseInt(month) && expenseYear === parseInt(year)){
            total += element.amount
        } 
    })
    if(total>budgetLimit){
        console.log(`Warning: You have exceeded your budget of $${budgetLimit} for ${key}. Total spent: $${total}.`)
    }
}

function exportExpenses(){
    const expenses = loadExpense()
    const headers = ["id", "date", "description", "amount", "category"]
    const headerLine = headers.join(",")
    const rows = expenses.map(e => `${e.id},${e.date},${e.description},${e.amount},${e.category || "uncategorized"}`)
    const csv = [headerLine, ...rows].join("\n")
    fs.writeFileSync('expenses.csv', csv)
    console.log("Expenses exported successfully")
}

function parseArgs(args){
    const result = {};
    for(let i=0; i<args.length; i+=2){
        const key = args[i].replace('--','');
        result[key] = args[i+1];
    }
    return result;
}


if(commands === "add"){
    const { description, amount, category } = parseArgs(commandArgs);
    addExpense(description, amount, category);
}

if(commands=='list'){
    const { category } = parseArgs(commandArgs)
    listExpenses(category)
}

if(commands=='summary'){
    const{month} = parseArgs(commandArgs)
    summaryExpenses(month);
}

if(commands == "delete"){
    const{id} = parseArgs(commandArgs)
    deleteExpense(id)
}

if(commands == "update"){
    const { description, amount, id, category } = parseArgs(commandArgs)
    updateExpenses(id, description, amount, category)
}

if(commands == "budget"){
    const{month, amount} = parseArgs(commandArgs)
    setBudget(month,amount)
}

if(commands == "export"){
    exportExpenses()
}