async function showProfile() {
    const errorMessage = document.querySelector('#cv-profile-error');

    try {
        const response = await fetch('./cv.json');
        if (!response.ok) throw new Error('cv.json ei avanenud');

        const data = await response.json();
        if (
            typeof data.firstName !== 'string' || !data.firstName.trim() ||
            typeof data.lastName !== 'string' || !data.lastName.trim() ||
            !Number.isInteger(data.age) || data.age < 1 ||
            typeof data.email !== 'string' || !data.email.includes('@')
        ) {
            throw new Error('Kontrolli CV andmeid failis cv.json');
        }

        const name = data.firstName + ' ' + data.lastName;
        document.querySelector('#cv-name').textContent = name;
        document.querySelector('#cv-age').textContent = 'Vanus: ' + data.age;
        document.querySelector('#cv-email').textContent = data.email;
        document.title = name + ' | CV';
    } catch (error) {
        errorMessage.textContent = 'CV andmeid ei saanud laadida.';
        errorMessage.hidden = false;
        console.error(error);
    }
}

showProfile();
