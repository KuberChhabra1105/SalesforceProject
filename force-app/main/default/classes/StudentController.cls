public with sharing class StudentController {

    @AuraEnabled(cacheable=true)
    public static List<Student__c> getStudents() {
        return [SELECT Id, Name, Email__c, Course__c FROM Student__c];
    }

    @AuraEnabled
    public static Student__c createStudent(Student__c student) {
        insert student;
        return student;
    }

    @AuraEnabled
    public static void deleteStudent(Id studentId) {
        delete [SELECT Id FROM Student__c WHERE Id = :studentId];
    }
}
