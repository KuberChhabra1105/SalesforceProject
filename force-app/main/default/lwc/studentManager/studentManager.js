import { LightningElement, track, wire } from 'lwc';
import getStudents from '@salesforce/apex/StudentController.getStudents';
import createStudentRecord from '@salesforce/apex/StudentController.createStudent';
import deleteStudentRecord from '@salesforce/apex/StudentController.deleteStudent';

export default class StudentManager extends LightningElement {
    @track name;
    @track email;
    @track course;
    @track students;

    @wire(getStudents)
    wiredStudents({ data, error }) {
        if (data) {
            this.students = data;
        } else if (error) {
            console.error(error);
        }
    }

    handleName(event) { this.name = event.target.value; }
    handleEmail(event) { this.email = event.target.value; }
    handleCourse(event) { this.course = event.target.value; }

    createStudent() {
        const student = { Name: this.name, Email__c: this.email, Course__c: this.course };
        createStudentRecord({ student })
            .then(() => { return refreshApex(this.wiredStudents); })
            .catch(error => { console.error(error); });
    }

    deleteStudent(event) {
        const id = event.target.dataset.id;
        deleteStudentRecord({ studentId: id })
            .then(() => { return refreshApex(this.wiredStudents); })
            .catch(error => { console.error(error); });
    }
}
