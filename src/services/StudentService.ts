import { Student } from '../models/Student';

export class StudentService {
    private students: Student[] = [];
    
    async addStudent(name: string, studentId: string): Promise<Student> {
        if (!name) throw new Error('姓名不能为空');
        if (!studentId) throw new Error('学号不能为空');
        
        if (name.length > 50) throw new Error('姓名过长');
        if (!/^\d{10}$/.test(studentId)) throw new Error('学号格式错误');
        
        const student = new Student();
        student.id = this.students.length + 1;
        student.name = name;
        student.studentId = studentId;
        student.enrollmentDate = new Date();
        
        this.students.push(student);
        
        // 与GradeService重复的验证模式
        if (student.name.length > 50) {
            throw new Error('姓名过长');
        }
        
        return student;
    }
    
    // 重复的验证方法
    validateStudentData(data: any): string[] {
        const errors: string[] = [];
        if (!data.name) errors.push('姓名不能为空');
        if (!data.studentId) errors.push('学号不能为空');
        if (data.name && data.name.length > 50) errors.push('姓名过长');
        return errors;
    }
}