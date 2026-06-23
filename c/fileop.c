#include <stdio.h>
#include <stdlib.h>

#define FILENAME "numbers.txt"

int main() {
    FILE *file;
    int number, count;

    // Step 1: Load and display numbers from file (if exists)
    file = fopen(FILENAME, "r");
    if (file != NULL) {
        printf("Numbers loaded from file:\n");
        while (fscanf(file, "%d", &number) != EOF) {
            printf("%d ", number);
        }
        printf("\n");
        fclose(file);
    } else {
        printf("No previous data found.\n");
    }

    // Step 2: Store new numbers into file
    file = fopen(FILENAME, "w");
    if (file == NULL) {
        printf("Error opening file for writing.\n");
        return 1;
    }

    printf("How many numbers do you want to store? ");
    scanf("%d", &count);

    printf("Enter %d numbers one by one:\n", count);
    for (int i = 0; i < count; i++) {
        scanf("%d", &number);
        fprintf(file, "%d ", number);
    }

    fclose(file);
    printf("Numbers saved to file '%s'.\n", FILENAME);

    return 0;
}
