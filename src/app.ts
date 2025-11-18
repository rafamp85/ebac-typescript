const calculateAge = (birth: string): number => {
    const birthDate = new Date(birth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();
    const birthMonth = birthDate.getMonth();
    const birthDay = birthDate.getDate();

    if (currentMonth < birthMonth || (currentMonth === birthMonth && currentDay < birthDay)) {
        age--;
    }

    return age;
}

console.log(calculateAge("1975-10-20"));
console.log(calculateAge("2000-12-01"));
console.log(calculateAge("2000-11-11"));
console.log(calculateAge("2010-11-11"));