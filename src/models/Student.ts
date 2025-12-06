export class Student {
    id: number = 0;
    name: string = '';
    studentId: string = '';
    enrollmentDate: Date = new Date();
    
    // 与Grade中类似的验证方法
    validate(): string[] {
        const errors: string[] = [];
        if (!this.name) errors.push('姓名不能为空');
        if (!this.studentId) errors.push('学号不能为空');
        return errors;
    }
}