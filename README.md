# INTRODUCTION-TO-ALGORITHMS

Implementation of algorithms from "Introduction to Algorithms" by Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein.

## Project Structure

```
.
├── README.md
├── sorting/
│   ├── insertion_sort.py
│   └── __init__.py
├── tests/
│   ├── test_insertion_sort.py
│   └── __init__.py
└── requirements.txt
```

## Algorithms Implemented

### Sorting Algorithms
- **Insertion Sort** - A simple sorting algorithm that builds the final sorted array one item at a time

## Getting Started

### Prerequisites
- Python 3.7+

### Installation
```bash
git clone https://github.com/yourusername/introduction-to-algorithms.git
cd introduction-to-algorithms
pip install -r requirements.txt
```

### Running Tests
```bash
python -m pytest tests/
```

## Usage

```python
from sorting.insertion_sort import insertion_sort

arr = [5, 2, 4, 6, 1, 3]
sorted_arr = insertion_sort(arr)
print(sorted_arr)  # Output: [1, 2, 3, 4, 5, 6]
```

## Contributing

Feel free to submit pull requests to add more algorithm implementations or improve existing ones.

## License

This project is licensed under the MIT License.
