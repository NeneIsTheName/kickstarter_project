import { defineStore } from 'pinia';

export const flashMessageStore = defineStore('flashMessage', {
    state: () => ({
        message: '',
        type: 'success',
    }),
    actions: {
        setFlash(message, type = 'success'){
            this.message = message;
            this.type = type;
        },
        consumeFlash(){
            if (!this.message) return null;
            const flash = { message: this.message, type: this.type };
            this.clear();
            return flash;
        },
        clear(){
            this.message = '';
            this.type = 'success';
        },
    },
});