let input = { admin: ["read", "write"], user: ["read"], staff: ["write"] };
let checkRole = "user";
let action = "read";


if (input[checkRole] && input[checkRole].includes(action)) {
    console.log(true); 
} else {
    console.log(false);
}   
