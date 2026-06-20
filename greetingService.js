export function formatName(firstName, lastName){
    return `${firstName} ${lastName}`;
    
}

export function getGreeting(timeOfDay){
    if(timeOfDay === "morning"){
        return "Good morning";
    }
    if(timeOfDay === "afternoon"){
        return "Good afternoon";
    }
    return "Good evening";
}

export function createGreeting(firstName, lastName, timeOfDay){
    const greeting = getGreeting(timeOfDay);
    const name = formatName(firstName, lastName);
    return `${greeting}, ${name}`;
}


