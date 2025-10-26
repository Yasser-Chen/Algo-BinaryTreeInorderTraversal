function TreeNode(val, left, right) {
    this.val = val ?? 0;
    this.left = left ?? null;
    this.right = right ?? null;
}

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var inorderTraversal = function (root) {
    const result = [];
    crawler(root, result);
    return result;
};

function crawler(node, result) {
    if (!node) return;

    // visit left
    crawler(node.left, result);
    // add current
    result.push(node.val);
    // visit right
    crawler(node.right, result);
}

const root = new TreeNode(
    1, null, new TreeNode(
        2, new TreeNode(3)
    )
);

console.log(inorderTraversal(root)); // Output: [1, 3, 2]
