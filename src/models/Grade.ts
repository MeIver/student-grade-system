export class Grade {
    id: number = 0;
    studentId: number = 0;
    course: string = '';
    score: number = 0;
    level: string = '';
    date: Date = new Date();
    
    // 业务逻辑不应在模型中
    isPassing(): boolean {
        return this.score >= 60;
    }
    
    // 验证逻辑不应在模型中
    validate(): string[] {
        const errors: string[] = [];
        if (!this.studentId) errors.push('学生ID不能为空');
        if (!this.course) errors.push('课程不能为空');
        if (this.score < 0 || this.score > 100) errors.push('分数无效');
        return errors;
    }
    
    // 格式化逻辑不应在模型中
    toJSON(): any {
        return {
            id: this.id,
            studentId: this.studentId,
            course: this.course,
            score: this.score,
            level: this.level
        };
    }
}