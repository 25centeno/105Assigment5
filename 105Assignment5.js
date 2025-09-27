// PromptSync //
const prompt = require("prompt-sync")();

// Global Variables //
const arrayTable1 = ["Greg", "Mary", "Devon", "James"];
const arrayTemp = [];
const arrayTable2 = [];

// Functions //
function arrayFunction(){
    console.clear();

    var x = 0;
    var y = 0;
    var z = 0
    
    var choice = "";

    function remove(){
        console.clear();

        console.log("\nTable One");
        console.log(arrayTable1);
        console.log("\nWhat do you want to remove");

        while (y == 0){
            if(z == 1){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nThat doesnt exist in the array. Try Again.");
            } else if (z == 0){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nItem Removed. Anything Else?");
            };

            choice = prompt();

            var index = arrayTable1.indexOf(choice);



            if (index === -1){
                z = 1;
            } else {
                arrayTable1.splice(index, 1);
                z = 0;
            };

            if (choice == ""){
                y = 1;
            };
        };
    };

    function add(){
        console.clear();

        console.log("\nTable One");
        console.log(arrayTable1);
        console.log("\nWhat do you want to add?");

        while (y == 0){
            if(z == 1){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nThat already exists in the array. Try Again.");
            } else if (z == 0){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nItem Added. Anything Else?");
            };

            var name = "";
            name = prompt();

            console.log("\nIndex? (Number)");
            choice = prompt();

            var index = arrayTable1.indexOf(name);


            if (index !== -1){
                z = 0;
            } else {
                arrayTable1.splice(choice, 0, name);
                z = 1;
            };

            if (choice == ""){
                y = 1;
            };
        };
    };

    function secondArray(){
        console.clear();

        console.log("\nTable One")
        console.log(arrayTable1)
        console.log("\nWhat do you want to remove");

        while (y == 0){
            if(z == 1){
                console.clear();

                console.log("\nTable One")
                console.log(arrayTable1)
                console.log("\nThat doesnt exist in the array. Try Again.")
            } else if (z == 0){
                console.clear();

                console.log("\nTable One")
                console.log(arrayTable1)
                console.log("\nItem Removed. Anything Else?")
            };

            choice = prompt();

            var index = arrayTable1.indexOf(choice);



            if (index === -1){
                z = 1;
            } else {
                arrayTable1.splice(index, 1);
                z = 0;
            };

            if (choice == ""){
                y = 1;
            };
        };
    };

    function indexOfFunction(){
        console.clear();

        console.log("\nTable One");
        console.log(arrayTable1);
        console.log("\nWhat do you want to remove");

        var temp = "";

        while (y == 0){
            if(z == 1){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nThat doesnt exist in the array. Try Again.");
            } else if (z == 0){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nIt has a Index of"+temp+". Anything Else?");
            };

            choice = prompt();

            var index = arrayTable1.indexOf(choice);



            if (index === -1){
                z = 1;
            } else {
                temp = index
                z = 0;
            };

            if (choice == ""){
                y = 1;
            };
        };
    }

    function refactorFunction(){
        console.clear();

        console.log("\nTable One");
        console.log(arrayTable1);
        console.log("\nWhat do you want to add?");

        while (y == 0){
            if(z == 1){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nThat doesnt exist in the array. Try Again.");
            } else if (z == 0){
                console.clear();

                console.log("\nTable One");
                console.log(arrayTable1);
                console.log("\nItem Refactored. Anything Else?");
            };

            var name = "";
            name = prompt();

            console.log("\nIndex? (Name)");
            choice = prompt();

            var index = arrayTable1.indexOf(name);
            var index2 = arrayTable1.indexOf(choice);

            if (index2 === -1){
                z = 1;
            } else {
                arrayTable1.splice(index2, 1, name);
                z = 0;
            };

            if (choice == ""){
                y = 1;
            };
        };
    };

    while (x == 0){
        console.log("\nTable One");
        console.log(arrayTable1);
        console.log("\nTable Two");
        console.log(arrayTable2);

        y = 0;
        z = 2;

        console.log("\nWhat do you wish to do.\n\t1. Remove\n\t2. Add\n\t3. SecondArray\n\t4. Index Of\n\t5. Refactor\n\t6. Quit");
        choice = prompt();

        if (choice == 1){
            remove();
        } else if (choice == 2){
            add();
        } else if (choice == 3){
            secondArray();
        } else if (choice == 4){
            indexOfFunction();
        } else if (choice == 5){
            refactorFunction();
        } else if (choice == 6){
            x = 1;
        };
    };
};

// Start //
arrayFunction();

// I didnt get to 11 and 7 //