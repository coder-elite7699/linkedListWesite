const codeData = [
{
    id: "code1",
    code: `
struct node{
    public:
    int data;
    node *next;

    public:
    node(int data1, node* next1){
        data = data1;
        next = next1;
    }

    public:
    node(int data1){
        data = data1;
        next = nullptr;
    }
}
    `
},
{
    id: "code2",
    code: `
class node{
    public:
    int data;
    node *next;

    public:
    node(int data1, node* next1){
        data = data1;
        next = next1;
    }

    public:
    node(int data1){
        data = data1;
        nexr = nullptr;
    }
}    
    `
}
]

codeData.forEach(element => {  
    let CodeDiv = document.querySelector(`#${element.id}`);
    let pre = document.createElement("pre");
    pre.innerText = element.code;

    CodeDiv.appendChild(pre);
});