class EventBus {

    constructor() {
        this.events = {}
    }

    emit(eventName, data) {
        if(!this.events[eventName]) return;
        this.events[eventName].forEach(callback => callback(data));
    }

    subscribe(eventName, callback) {
        if(!this.events[eventName]){
            this.events[eventName] = [];
        }
        this.events[eventName].push(callback);
        return () => {
            this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
        }
    }

}

 export default new EventBus();