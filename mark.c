
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    int marks[5], total = 0, pass = 1;
    float percentage;
    char grade;

    if (argc != 6) return 1;

    for (int i = 0; i < 5; i++) {
        marks[i] = atoi(argv[i + 1]);

        if (marks[i] < 0 || marks[i] > 100)
            return 1;

        total += marks[i];

        if (marks[i] < 40)
            pass = 0;
    }

    percentage = total / 5.0;

    if (percentage >= 90) grade = 'A';
    else if (percentage >= 80) grade = 'B';
    else if (percentage >= 70) grade = 'C';
    else if (percentage >= 60) grade = 'D';
    else if (percentage >= 40) grade = 'E';
    else grade = 'F';

    printf("%d,%.2f,%c,%s",
           total, percentage, grade,
           pass ? "PASS" : "FAIL");

    return 0;
}
