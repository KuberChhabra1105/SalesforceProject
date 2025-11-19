import { LightningElement } from 'lwc';

export default class CounterApp extends LightningElement {
    count = 0;

    handleIncrease() {
        this.count++;
    }

    handleDecrease() {
        this.count--;
    }

    handleReset() {
        this.count = 0;
    }
}
