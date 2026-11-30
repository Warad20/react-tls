CREATE DATABASE student_grade_management;

USE student_grade_management;
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(100)
);
CREATE TABLE grades (
    grade_id INT PRIMARY KEY,
    student_id INT,
    grade VARCHAR(2),
    FOREIGN KEY (student_id) REFERENCES students(student_id)
);
INSERT INTO students VALUES
(1, 'Ahmed Ali'),
(2, 'Mohamed Hassan'),
(3, 'Amina Omar'),
(4, 'Fatima Ahmed'),
(5, 'Abdi Yusuf'),
(6, 'Hodan Ali'),
(7, 'Maryan Hassan'),
(8, 'Khalid Omar'),
(9, 'Sahra Mohamed'),
(10, 'Ismail Ahmed'),
(11, 'Farah Ali'),
(12, 'Hani Yusuf'),
(13, 'Abdullahi Hassan'),
(14, 'Nasteha Omar'),
(15, 'Bashir Mohamed'),
(16, 'Leyla Ahmed'),
(17, 'Omar Yusuf'),
(18, 'Ikram Ali'),
(19, 'Jama Hassan'),
(20, 'Yasmin Omar');
SELECT * FROM students;

INSERT INTO grades VALUES
(1, 1, 'A'),
(2, 2, 'B'),
(3, 3, 'A'),
(4, 4, 'A'),
(5, 5, 'C'),
(6, 6, 'B'),
(7, 7, 'A'),
(8, 8, 'B'),
(9, 9, 'A'),
(10, 10, 'C'),
(11, 11, 'B'),
(12, 12, 'A'),
(13, 13, 'B'),
(14, 14, 'A'),
(15, 15, 'C'),
(16, 16, 'B'),
(17, 17, 'A'),
(18, 18, 'B'),
(19, 19, 'A'),
(20, 20, 'A');
SELECT * FROM grades;

SELECT students.student_name, grades.grade
FROM students
INNER JOIN grades
ON students.student_id = grades.student_id
WHERE students.student_name = 'Mohamed Hassan';

