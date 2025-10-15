document.addEventListener('alpine:init', () => {
    Alpine.data('counter', () => ({
        count: 0,
        name: 'Mary',

        logCount() {
            console.log(this.count);
        }
    }));
});