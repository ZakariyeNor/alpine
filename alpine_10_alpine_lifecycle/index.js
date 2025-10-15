document.addEventListener('alpine:init', () => {
    Alpine.data('signupForm', () => ({
        posts: [],
        bg: '',

        init() {
            console.log('init called');
        },
    }));
});