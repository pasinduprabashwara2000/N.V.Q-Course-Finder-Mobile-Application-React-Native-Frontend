export interface User {
    _id : string;
    name  : string;
    email : string;
    savedCourses : string [];
    role : 'Admin' | 'User';
    isActive : boolean;
}
