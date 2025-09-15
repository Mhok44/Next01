export default function MemberPage(parameter: { params: { id: string } })
{
const { id } = parameter.params;

return (
<div>
<h1 className="text-2xl mb-4 font-bold text-green-400">Member Detail Page. {id}</h1>
</div>

);
}