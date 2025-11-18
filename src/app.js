var calculateAge = function (birth) {
    var birthDate = new Date(birth);
    var today = new Date();
    var age = today.getFullYear() - birthDate.getFullYear();
    var currentMonth = today.getMonth();
    var currentDay = today.getDate();
    var birthMonth = birthDate.getMonth();
    var birthDay = birthDate.getDate();
    if (currentMonth < birthMonth || (currentMonth === birthMonth && currentDay < birthDay)) {
        age--;
    }
    return age;
};
console.log(calculateAge("1975-10-20"));
console.log(calculateAge("2000-12-01"));
console.log(calculateAge("2000-11-11"));
