import {prisma} from "@eshop/common";


const intializeConfig=async()=>{
    try {
        const exisitingConfig=await prisma.site_config.findFirst();
        if (!exisitingConfig){
            await prisma.site_config.create({data:{
                categories:["Electronics","Fashion","Home & Kitchen", "Sports & Fitness"],
                subCategories:{
                    "Electronics":["Mobiles","Laptops","Accessories","Gaming"],
                    "Fashion":["Men","Women","Kids","Footwear"],
                    "Home & Kitchen":["Furniture","Decor","Appliances"],
                    "Sports & Fitness":["Gym Equipment","Outdoor Sports","Wearables"]
                }
            }})
        }
    } catch (error) {
        console.log(error,"error")
    }
}
export default intializeConfig;