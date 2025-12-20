const accountId = 144553
let accountEmail = "rashidabdul7097@gmail.com"
var accountPassword = "98765"
accountCity = "Delhi"
let accountState;

// accountId = 3 // not allowed



accountEmail = "hec@te.com"
accountPassword = "1212345"
accountCity = "Jaipur"

console.log(accountId);

/*
Prefer not to use var
bacause of issue in black scope and fuctional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
