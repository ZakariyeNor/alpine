document.addEventListener('alpine:init', () => {
    Alpine.data('signupForm', () => ({
        username: '',
        password: '',
        passwordConfirm: '',
        belt: '',
        bio: '',
        newslatter: true,

        submitForm() {
            console.log(this.username, this.password, this.passwordConfirm, this.belt, this.bio, this.newslatter);
        }
    }));
});