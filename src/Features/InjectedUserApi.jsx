import { baseApi } from "./Api";

export const InjectedUserAPi =  baseApi.injectEndpoints({
 endpoints:(builder)=>({
  //to show all users
    showUser: builder.query({
        query:()=>"/userData",
        transformResponse: (user)=>(user.reverse()),
        providesTags:["userTag"]
    }),
    //to create/add user
    createUser: builder.mutation({
        query:(user)=>({
        url: "/userData",
          method:"POST",
          body: user
        }),
        invalidatesTags: ["userTag"],
        //for optimistic updates
        async onQueryStarted(user,{dispatch,queryFulfilled}){
          const action= dispatch(
            baseApi.util.updateQueryData("showUser",undefined,(allusers)=>{
              allusers.unshift({id: crypto.randomUUID(),...user})//id: crypto.randomUUID() will assign a random id 
            })
          )
          try {
            await queryFulfilled
          } catch {
            action.undo();
          }
        }
    }),
    //to update user
    updateUser: builder.mutation({
      query:(updateData)=>({
        url: `/userData/${updateData.id}`,
        method:"PUT",
        body: updateData,//body contain data we are sending to server
      }),     
       invalidatesTags:["userTag"],
       async  onQueryStarted(updateData,{dispatch,queryFulfilled}) {
        const action = dispatch(
          baseApi.util.updateQueryData("showUser",undefined,(allusers)=>{
            const userIndex= allusers.findIndex((elem)=>(elem.id === updateData.id));
            allusers[userIndex]={...allusers[userIndex], ...updateData}
          })
        )
        try {
          await queryFulfilled
        } catch  {
          action.undo()
        }
       }
    }),
    //to delete user
    deleteUser: builder.mutation({
      query:(id)=>({
        url: `/userData/${id}`,
        method:"DELETE"
      }),
      invalidatesTags:["userTag"],
      async onQueryStarted(id,{dispatch,queryFulfilled}){
        const action = dispatch(
          baseApi.util.updateQueryData("showUser",undefined,(allusers)=>{
            const userIndex = allusers.findIndex((elem)=>(elem.id===id));
            allusers.splice(userIndex,1)
          })
        )
        try {
          await queryFulfilled
        } catch  {
          action.undo()
        }
      }
    }),
    
 })
})

export const {useShowUserQuery,useCreateUserMutation,useDeleteUserMutation,useUpdateUserMutation} = baseApi;