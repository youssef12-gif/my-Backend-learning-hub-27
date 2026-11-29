//1️⃣ Types & Variables
type ItemId = number | string
type ItemCategory = "electronics" | "books" | "personal"
enum ItemStatus  {Lost , Found , Returned}
let explicit:string = "explicit"
let inferece = "inference"

//2️⃣ Interfaces & Objects
interface LostItem{
  id: ItemId,
  name:string,
  category:ItemCategory,
  status:ItemStatus,
  description?:string,
  readonly reportedAt:number
}

 let lostItem1:LostItem = {
    id:1,
    name:"Bag",
    category: "personal",
    status: ItemStatus.Lost,
    description:"Blak bag",
    reportedAt:Date.now()
 }


  let lostItem2:LostItem = {
    id:'2',
    name:"Pragamtic Programmer",
    category: 'books',
    status: ItemStatus.Found,
    description:"Book conating of 600 pages with black hover",
    reportedAt:Date.now()
 }

 //3️⃣ Functions
 let reportItem = (name:string , category:ItemCategory , id: ItemId):LostItem=>{
    let lostItem:LostItem = {
        id:id , 
        name:name , 
        category:category,
        status:ItemStatus.Lost ,
        reportedAt:Date.now()
    }

    return lostItem   
 }

 let findItem = (items:LostItem[] , ID:ItemId):LostItem | undefined=>{
    let len:number = items.length

     for(let i = 0 ; i < len ; i++){
         if(items[i]?.id == ID){
            return items[i]
         }
     }
     return undefined
 }


 //4️⃣ Arrays & Tuples
 let reportedItem1:LostItem = reportItem('mouse' , "electronics" , 3)
 let reportedItem2:LostItem =  reportItem('iphone' , "electronics" , '4')

let reportedItems:LostItem[] = [reportedItem1, reportedItem2]

let location:[string , number] = ['Negma El khattab'  , 5]

console.log(`The lost items: ${reportedItems.map(item => item.name)} are found in bulding: ${location[0]}
             at room: ${location[1]}`)

//5️⃣ Union Types & Type Narrowing
let checkIdType = (ItemID:any):void=>{
    if(ItemID && typeof ItemID === "string" || typeof ItemID === "number"){
        console.log("This type is valid")
    }else{
        if(!ItemID){
            console.log("This type is invalid" , typeof ItemID)
        }
    }
}

 function wrapInResponse<T>(val:T):object{
  return{
    message: "success" , 
    data: val
  }
}

console.log(wrapInResponse(reportedItem1))
console.log(wrapInResponse(reportedItems))

// 7️⃣ Utility Types
 function updateItem(updatedProperties:Partial<LostItem> , Item:LostItem):LostItem{
    return{...Item , ...updatedProperties }
 }

let updatedLostItem1:LostItem = updateItem({id:10} , lostItem1 )

console.log(updatedLostItem1)
//8️⃣ Classes & Access Modifiers
class RescueTeam{
  constructor(
    public readonly name:string , 
    private reportedItems:LostItem[]
  ){}

  addLostItem(reportedItem:LostItem):void{
    this.reportedItems.push(reportedItem)
  }

  displayReportedItems():void{
    for(let i = 0  ; i < this.reportedItems.length ; i++){
        console.log(this.reportedItems[i])
    }
  }
}

let rescueTeam:RescueTeam= new RescueTeam("Rescue team 1" , reportedItems)
rescueTeam.displayReportedItems()
rescueTeam.addLostItem(updatedLostItem1)
rescueTeam.displayReportedItems()


//🎯 Bonus Challenge
  let reportedItem3:unknown =  reportItem('keyboard' , "electronics" , "6")

  if(reportedItem3 && typeof reportedItem3 === "object" 
     && "id" in reportedItem3 && typeof "id" === "string"
  ){
    console.log(reportedItem3.id)
  }
  



